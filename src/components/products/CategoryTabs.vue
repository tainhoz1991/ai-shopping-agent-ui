<template>
  <nav v-if="categories.length" class="category-tabs" aria-label="Filter by category">
    <div class="category-tabs__scroll">
      <button
        class="category-tab"
        :class="{ 'category-tab--active': activeCategory === 'all' }"
        @click="$emit('category-change', 'all')"
      >
        All
        <span class="category-tab__count">{{ total }}</span>
      </button>

      <button
        v-for="cat in categories"
        :key="cat"
        class="category-tab"
        :class="{ 'category-tab--active': activeCategory === cat }"
        @click="$emit('category-change', cat)"
      >
        {{ cat }}
        <span class="category-tab__count">{{ categoryCounts[cat] ?? 0 }}</span>
      </button>
    </div>
  </nav>
</template>

<script setup>
const props = defineProps({
  categories:     { type: Array,  required: true },
  activeCategory: { type: String, default: 'all' },
  categoryCounts: { type: Object, default: () => ({}) },
  total:          { type: Number, default: 0 }
})

defineEmits(['category-change'])
</script>

<style scoped>
.category-tabs {
  background: var(--surface);
  border-bottom: 1px solid var(--border);
  position: sticky;
  top: 0;
  z-index: 50;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.04);
}

.category-tabs__scroll {
  display: flex;
  align-items: stretch;
  overflow-x: auto;
  scrollbar-width: none;
  -ms-overflow-style: none;
  max-width: 1280px;
  margin: 0 auto;
  padding: 0 1rem;
  gap: 0;
}

.category-tabs__scroll::-webkit-scrollbar {
  display: none;
}

.category-tab {
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  padding: 0.85rem 1.1rem;
  font-size: 0.875rem;
  font-weight: 500;
  font-family: inherit;
  color: var(--text-muted);
  background: transparent;
  border: none;
  border-bottom: 2.5px solid transparent;
  white-space: nowrap;
  flex-shrink: 0;
  transition: color var(--transition), border-color var(--transition);
  cursor: pointer;
}

.category-tab:hover {
  color: var(--text);
  border-bottom-color: var(--border);
}

.category-tab--active {
  color: var(--primary);
  font-weight: 600;
  border-bottom-color: var(--primary);
}

.category-tab__count {
  font-size: 0.72rem;
  font-weight: 600;
  padding: 0.1rem 0.45rem;
  border-radius: 50px;
  background: var(--bg);
  color: var(--text-muted);
  line-height: 1.5;
  transition: background var(--transition), color var(--transition);
}

.category-tab--active .category-tab__count {
  background: rgba(108, 99, 255, 0.12);
  color: var(--primary);
}
</style>
