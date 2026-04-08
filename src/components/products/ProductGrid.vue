<template>
  <section class="product-grid-section">

    <!-- ── Category stacks view ─────────────────────────────────────────────── -->
    <div v-if="showGrouped && !loading" class="stacks-view">
      <header class="stacks-header">
        <h2 class="stacks-title">Browse by Category</h2>
        <p class="stacks-subtitle">
          Found <strong>{{ allCategories.length }}</strong>
          {{ allCategories.length === 1 ? 'category' : 'categories' }} for
          <em>"{{ query }}"</em> &mdash; select one to explore its products.
        </p>
      </header>

      <div class="stacks-row">
        <CategoryStack
          v-for="cat in allCategories"
          :key="cat.category_name"
          :category="cat"
          @select="$emit('category-select', cat.category_name)"
        />
      </div>
    </div>

    <!-- ── Loading skeleton ─────────────────────────────────────────────────── -->
    <template v-else-if="loading">
      <div class="results-bar">
        <p class="results-bar__count">Searching<span class="loading-dots"></span></p>
      </div>
      <div class="product-grid">
        <div v-for="n in 8" :key="n" class="skeleton-card">
          <div class="skeleton skeleton--img"></div>
          <div class="skeleton-body">
            <div class="skeleton skeleton--line"></div>
            <div class="skeleton skeleton--line skeleton--short"></div>
            <div class="skeleton skeleton--price"></div>
          </div>
        </div>
      </div>
    </template>

    <!-- ── Error ─────────────────────────────────────────────────────────────── -->
    <div v-else-if="error" class="empty-state">
      <span class="empty-state__icon">⚠️</span>
      <p class="empty-state__title">Something went wrong</p>
      <p class="empty-state__msg">{{ error }}</p>
    </div>

    <!-- ── No results ────────────────────────────────────────────────────────── -->
    <div v-else-if="query && products.length === 0 && !showGrouped" class="empty-state">
      <span class="empty-state__icon">🔍</span>
      <p class="empty-state__title">No products found</p>
      <p class="empty-state__msg">Try a different search term.</p>
    </div>

    <!-- ── Initial / idle state ──────────────────────────────────────────────── -->
    <div v-else-if="!query" class="empty-state empty-state--initial">
      <span class="empty-state__icon">🛍️</span>
      <p class="empty-state__title">Ask the assistant</p>
      <p class="empty-state__msg">Your product results will appear here.</p>
    </div>

    <!-- ── Single-category flat grid ─────────────────────────────────────────── -->
    <template v-else>
      <!-- Back + category header -->
      <div class="category-header">
        <button class="back-btn" @click="$emit('category-select', 'all')">
          &#8592; All categories
        </button>
        <div class="category-header__right">
          <span class="category-header__name">{{ activeCategoryName }}</span>
          <span class="category-header__count">{{ total }} products</span>
        </div>
      </div>

      <!-- Sort controls -->
      <div class="results-bar">
        <p></p>
        <div class="sort-controls" role="group" aria-label="Sort products">
          <button
            v-for="opt in SORT_OPTIONS"
            :key="opt.value"
            class="sort-btn"
            :class="{ 'sort-btn--active': sortBy === opt.value }"
            @click="$emit('sort-change', opt.value)"
          >
            {{ opt.label }}
          </button>
        </div>
      </div>

      <div class="product-grid">
        <ProductCard
          v-for="product in products"
          :key="product.id"
          :product="product"
          :is-compared="isInCompare(product.id)"
          :compare-disabled="compareDisabled"
          @compare-toggle="$emit('compare-toggle', $event)"
        />
      </div>
    </template>

  </section>
</template>

<script setup>
import { computed } from 'vue'
import ProductCard   from './ProductCard.vue'
import CategoryStack from './CategoryStack.vue'

const SORT_OPTIONS = [
  { value: 'default',    label: '⭐ Recommended' },
  { value: 'price_asc',  label: '↑ Price: Low to High' },
  { value: 'price_desc', label: '↓ Price: High to Low' }
]

const props = defineProps({
  products:           { type: Array,    required: true },
  allCategories:      { type: Array,    default: () => [] },
  groupedProducts:    { type: Object,   default: () => ({}) },
  showGrouped:        { type: Boolean,  default: false },
  activeCategory:     { type: String,   default: 'all' },
  total:              { type: Number,   default: 0 },
  query:              { type: String,   default: '' },
  sortBy:             { type: String,   default: 'default' },
  compareDisabled:    { type: Boolean,  default: false },
  loading:            { type: Boolean,  default: false },
  error:              { type: String,   default: null },
  isInCompare:        { type: Function, required: true }
})

defineEmits(['sort-change', 'compare-toggle', 'category-select'])

const activeCategoryName = computed(() => {
  const cat = props.allCategories.find(c => c.category_name === props.activeCategory)
  return cat?.category_name ?? props.activeCategory
})
</script>

<style scoped>
.product-grid-section {
  padding: 0 1rem 2rem;
}

/* ── Category stacks view ─────────────────────────────────────────────────── */
.stacks-view {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 2rem 0 1rem;
}

.stacks-header {
  text-align: center;
  margin-bottom: 2.5rem;
  max-width: 540px;
}

.stacks-title {
  font-size: 1.65rem;
  font-weight: 800;
  color: var(--text);
  letter-spacing: -0.02em;
  margin-bottom: 0.6rem;
}

.stacks-subtitle {
  font-size: 0.95rem;
  color: var(--text-muted);
  line-height: 1.6;
}

.stacks-subtitle strong { color: var(--text); font-weight: 600; }
.stacks-subtitle em     { font-style: normal; color: var(--primary); font-weight: 500; }

.stacks-row {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 2.5rem 3rem;
  width: 100%;
}

/* ── Single-category header ───────────────────────────────────────────────── */
.category-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 0.75rem;
  margin-bottom: 1rem;
  padding-bottom: 1rem;
  border-bottom: 1px solid var(--border);
}

.back-btn {
  display: inline-flex;
  align-items: center;
  gap: 0.3rem;
  font-size: 0.85rem;
  font-weight: 600;
  font-family: inherit;
  color: var(--primary);
  background: rgba(108, 99, 255, 0.07);
  border: 1.5px solid rgba(108, 99, 255, 0.2);
  border-radius: 50px;
  padding: 0.4rem 1rem;
  cursor: pointer;
  transition: background 0.18s, border-color 0.18s;
}

.back-btn:hover {
  background: rgba(108, 99, 255, 0.14);
  border-color: var(--primary);
}

.category-header__right {
  display: flex;
  align-items: center;
  gap: 0.6rem;
}

.category-header__name {
  font-size: 1.05rem;
  font-weight: 700;
  color: var(--text);
}

.category-header__count {
  font-size: 0.78rem;
  font-weight: 600;
  color: var(--primary);
  background: rgba(108, 99, 255, 0.1);
  padding: 0.2rem 0.65rem;
  border-radius: 50px;
}

/* ── Results / sort bar ───────────────────────────────────────────────────── */
.results-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 0.75rem;
  margin-bottom: 1.25rem;
  min-height: 2.5rem;
}

.results-bar__count {
  font-size: 0.9rem;
  color: var(--text-muted);
}

.loading-dots::after {
  content: '';
  animation: dots 1.2s steps(4, end) infinite;
}

@keyframes dots {
  0%   { content: ''; }
  25%  { content: '.'; }
  50%  { content: '..'; }
  75%  { content: '...'; }
  100% { content: ''; }
}

.sort-controls {
  display: flex;
  gap: 0.4rem;
  flex-wrap: wrap;
}

.sort-btn {
  padding: 0.4rem 0.9rem;
  font-size: 0.8rem;
  font-weight: 500;
  font-family: inherit;
  border-radius: 50px;
  border: 1.5px solid var(--border);
  background: var(--surface);
  color: var(--text-muted);
  cursor: pointer;
  transition: all var(--transition);
}

.sort-btn:hover {
  border-color: var(--primary);
  color: var(--primary);
}

.sort-btn--active {
  background: var(--primary);
  border-color: var(--primary);
  color: #fff;
}

/* ── Product grid ─────────────────────────────────────────────────────────── */
.product-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 1.25rem;
}

@media (max-width: 1100px) {
  .product-grid { grid-template-columns: repeat(3, 1fr); }
}

@media (max-width: 760px) {
  .product-grid { grid-template-columns: repeat(2, 1fr); }
}

@media (max-width: 460px) {
  .product-grid { grid-template-columns: 1fr; }
}

/* ── Skeleton ─────────────────────────────────────────────────────────────── */
.skeleton-card {
  background: var(--surface);
  border-radius: var(--radius-md);
  overflow: hidden;
  box-shadow: var(--shadow-sm);
}

.skeleton-body {
  padding: 0.875rem;
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.skeleton {
  background: linear-gradient(90deg, #e2e8f0 25%, #f0f4f8 50%, #e2e8f0 75%);
  background-size: 200% 100%;
  animation: shimmer 1.4s infinite;
  border-radius: 4px;
}

.skeleton--img   { aspect-ratio: 1/1; border-radius: 0; }
.skeleton--line  { height: 0.85rem; width: 90%; }
.skeleton--short { width: 60%; }
.skeleton--price { height: 1.25rem; width: 40%; margin-top: 0.25rem; }

@keyframes shimmer {
  0%   { background-position: 200% 0; }
  100% { background-position: -200% 0; }
}

/* ── Empty / initial states ───────────────────────────────────────────────── */
.empty-state {
  text-align: center;
  padding: 4rem 1rem;
  color: var(--text-muted);
}

.empty-state--initial { opacity: 0.6; }

.empty-state__icon {
  display: block;
  font-size: 3rem;
  margin-bottom: 1rem;
}

.empty-state__title {
  font-size: 1.1rem;
  font-weight: 600;
  color: var(--text);
  margin-bottom: 0.4rem;
}

.empty-state__msg { font-size: 0.9rem; }
</style>
