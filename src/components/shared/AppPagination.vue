<template>
  <nav v-if="totalPages > 1" class="pagination" aria-label="Product pagination">
    <button
      class="page-btn page-btn--arrow"
      :disabled="currentPage === 1"
      aria-label="Previous page"
      @click="$emit('page-change', currentPage - 1)"
    >
      &#8249;
    </button>

    <template v-for="page in visiblePages" :key="page">
      <span v-if="page === ELLIPSIS" class="page-ellipsis" aria-hidden="true">…</span>
      <button
        v-else
        class="page-btn"
        :class="{ 'page-btn--active': page === currentPage }"
        :aria-label="`Page ${page}`"
        :aria-current="page === currentPage ? 'page' : undefined"
        @click="$emit('page-change', page)"
      >
        {{ page }}
      </button>
    </template>

    <button
      class="page-btn page-btn--arrow"
      :disabled="currentPage === totalPages"
      aria-label="Next page"
      @click="$emit('page-change', currentPage + 1)"
    >
      &#8250;
    </button>
  </nav>
</template>

<script setup>
import { computed } from 'vue'

const ELLIPSIS = '...'
const WINDOW = 2 // pages to show either side of current

const props = defineProps({
  currentPage: { type: Number, required: true },
  totalPages:  { type: Number, required: true }
})

defineEmits(['page-change'])

const visiblePages = computed(() => {
  const { currentPage, totalPages } = props
  if (totalPages <= 7) {
    return Array.from({ length: totalPages }, (_, i) => i + 1)
  }

  const pages = []
  const left  = Math.max(2, currentPage - WINDOW)
  const right = Math.min(totalPages - 1, currentPage + WINDOW)

  pages.push(1)
  if (left > 2) pages.push(ELLIPSIS)

  for (let p = left; p <= right; p++) pages.push(p)

  if (right < totalPages - 1) pages.push(ELLIPSIS)
  pages.push(totalPages)

  return pages
})
</script>

<style scoped>
.pagination {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.35rem;
  padding: 1.5rem 0 0.5rem;
  flex-wrap: wrap;
}

.page-btn {
  min-width: 2.2rem;
  height: 2.2rem;
  padding: 0 0.5rem;
  border-radius: var(--radius-sm);
  border: 1.5px solid var(--border);
  background: var(--surface);
  color: var(--text);
  font-size: 0.875rem;
  font-weight: 500;
  font-family: inherit;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  transition: all var(--transition);
}

.page-btn:hover:not(:disabled):not(.page-btn--active) {
  border-color: var(--primary);
  color: var(--primary);
  background: var(--primary-light);
}

.page-btn--active {
  background: var(--primary);
  border-color: var(--primary);
  color: #fff;
  font-weight: 600;
}

.page-btn--arrow {
  font-size: 1.3rem;
  font-weight: 400;
  min-width: 2.2rem;
}

.page-btn:disabled {
  opacity: 0.35;
  cursor: not-allowed;
}

.page-ellipsis {
  min-width: 2.2rem;
  height: 2.2rem;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  color: var(--text-muted);
  font-size: 0.875rem;
  user-select: none;
}
</style>
