import { ref, computed } from 'vue'
import { searchProducts } from '@/services/productService'
import { groupProductsByCategory } from '@/models/product'

const PAGE_SIZE = 8
const MAX_COMPARE = 4
const MAX_RECENT_QUERIES = 5

export function useProductStore() {
    // Raw categories from server: [{category_name, category_description, products:[]}]
    const allCategories = ref([])
    const query = ref('')
    const total = ref(0)
    const currentPage = ref(1)
    const sortBy = ref('default') // 'default' | 'price_asc' | 'price_desc'
    const activeCategory = ref('all')
    const compareList = ref([])
    const recentQueries = ref([])
    const loading = ref(false)
    const error = ref(null)

    // ── Computed ───────────────────────────────────────────────────────────────

    // Flat product list with category injected for filter/sort compatibility
    const allProducts = computed(() =>
        allCategories.value.flatMap(cat =>
            (cat.products || []).map(p => ({ ...p, category: cat.category_name }))
        )
    )

    const sortedProducts = computed(() => {
        const list = [...allProducts.value]
        if (sortBy.value === 'price_asc') return list.sort((a, b) => a.price - b.price)
        if (sortBy.value === 'price_desc') return list.sort((a, b) => b.price - a.price)
        return list
    })

    // Unique ordered category names (drives CategoryTabs)
    const categories = computed(() => allCategories.value.map(c => c.category_name))

    const hasCategories = computed(() => allCategories.value.length > 0)

    // Per-category product counts (used by CategoryTabs badge)
    const categoryCounts = computed(() => {
        const counts = {}
        for (const cat of allCategories.value) {
            counts[cat.category_name] = cat.products?.length || 0
        }
        return counts
    })

    // Products after applying the active category filter
    const filteredProducts = computed(() => {
        if (activeCategory.value === 'all') return sortedProducts.value
        return sortedProducts.value.filter(p => p.category === activeCategory.value)
    })

    const filteredTotal = computed(() => filteredProducts.value.length)

    // Grouped view: only when showing all categories at once
    const showGrouped = computed(() => hasCategories.value && activeCategory.value === 'all')

    const groupedProducts = computed(() => groupProductsByCategory(filteredProducts.value))

    const totalPages = computed(() => Math.ceil(filteredProducts.value.length / PAGE_SIZE))

    const paginatedProducts = computed(() => {
        const start = (currentPage.value - 1) * PAGE_SIZE
        return filteredProducts.value.slice(start, start + PAGE_SIZE)
    })

    const compareDisabled = computed(() => compareList.value.length >= MAX_COMPARE)

    // ── Actions ────────────────────────────────────────────────────────────────

    async function search(newQuery) {
        const trimmed = (newQuery || '').trim()
        if (!trimmed) return

        loading.value = true
        error.value = null
        query.value = trimmed
        currentPage.value = 1
        activeCategory.value = 'all'
        compareList.value = []

        if (!recentQueries.value.includes(trimmed)) {
            recentQueries.value = [trimmed, ...recentQueries.value].slice(0, MAX_RECENT_QUERIES)
        }

        try {
            const result = await searchProducts(trimmed)
            allCategories.value = result.categories
            total.value = result.total_product
        } catch (err) {
            error.value = err.message
            allCategories.value = []
            total.value = 0
        } finally {
            loading.value = false
        }
    }

    function setCategory(cat) {
        activeCategory.value = cat
        currentPage.value = 1
    }

    function setPage(page) {
        currentPage.value = page
        window.scrollTo({ top: 0, behavior: 'smooth' })
    }

    function setSortBy(sort) {
        sortBy.value = sort
        currentPage.value = 1
    }

    function toggleCompare(product) {
        const idx = compareList.value.findIndex(p => p.id === product.id)
        if (idx >= 0) {
            compareList.value.splice(idx, 1)
        } else if (!compareDisabled.value) {
            compareList.value.push(product)
        }
    }

    function isInCompare(productId) {
        return compareList.value.some(p => p.id === productId)
    }

    function clearCompare() {
        compareList.value = []
    }

    return {
        // state
        query,
        allCategories,
        allProducts,
        paginatedProducts,
        groupedProducts,
        showGrouped,
        hasCategories,
        categories,
        categoryCounts,
        activeCategory,
        filteredTotal,
        total,
        currentPage,
        totalPages,
        sortBy,
        compareList,
        compareDisabled,
        loading,
        error,
        recentQueries,
        // actions
        search,
        setCategory,
        setPage,
        setSortBy,
        toggleCompare,
        isInCompare,
        clearCompare
    }
}
