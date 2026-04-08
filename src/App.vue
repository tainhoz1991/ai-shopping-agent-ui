<template>
  <div class="app">
    <!-- Header -->
    <header class="app-header">
      <div class="container app-header__inner">
        <div class="app-header__brand">
          <span class="app-header__logo" aria-hidden="true">🛍️</span>
          <span class="app-header__name">ShopAI</span>
        </div>
        <p class="app-header__tagline">Powered by AI · Find anything, instantly</p>
      </div>
    </header>

    <!-- Search hero -->
    <div class="app-hero">
      <div class="container">
        <ChatAssistant
          :loading="loading"
          :recent-queries="recentQueries"
          @search="search"
        />
      </div>
    </div>

    <!-- Results -->
    <main class="app-content container" :style="compareList.length ? 'padding-bottom: 96px' : ''">
      <ProductGrid
        :products="paginatedProducts"
        :all-categories="allCategories"
        :grouped-products="groupedProducts"
        :show-grouped="showGrouped"
        :active-category="activeCategory"
        :total="filteredTotal"
        :query="query"
        :sort-by="sortBy"
        :compare-disabled="compareDisabled"
        :loading="loading"
        :error="error"
        :is-in-compare="isInCompare"
        @sort-change="setSortBy"
        @compare-toggle="toggleCompare"
        @category-select="setCategory"
      />

      <AppPagination
        v-if="!showGrouped"
        :current-page="currentPage"
        :total-pages="totalPages"
        @page-change="setPage"
      />
    </main>

    <!-- Comparison panel (teleports to body) -->
    <ComparisonPanel
      :products="compareList"
      @remove="id => toggleCompare({ id })"
      @clear="clearCompare"
    />
  </div>
</template>

<script setup>
import ChatAssistant   from '@/components/search/ChatAssistant.vue'
import ProductGrid     from '@/components/products/ProductGrid.vue'
import AppPagination   from '@/components/shared/AppPagination.vue'
import ComparisonPanel from '@/components/comparison/ComparisonPanel.vue'
import { useProductStore } from '@/composables/useProductStore'

const {
  query,
  allCategories,
  paginatedProducts,
  groupedProducts,
  showGrouped,
  activeCategory,
  filteredTotal,
  currentPage,
  totalPages,
  sortBy,
  compareList,
  compareDisabled,
  loading,
  error,
  recentQueries,
  search,
  setCategory,
  setPage,
  setSortBy,
  toggleCompare,
  isInCompare,
  clearCompare
} = useProductStore()
</script>

<style scoped>
/* Header */
.app-header {
  background: linear-gradient(135deg, #6C63FF 0%, #8B5CF6 50%, #A78BFA 100%);
  color: #fff;
  padding: 1rem 0;
  box-shadow: 0 2px 12px rgba(108, 99, 255, 0.3);
}

.app-header__inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 0.5rem;
}

.app-header__brand {
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.app-header__logo {
  font-size: 1.5rem;
  line-height: 1;
}

.app-header__name {
  font-size: 1.35rem;
  font-weight: 700;
  letter-spacing: -0.01em;
}

.app-header__tagline {
  font-size: 0.8rem;
  opacity: 0.8;
  font-weight: 400;
}

/* Hero */
.app-hero {
  background: linear-gradient(180deg, rgba(108, 99, 255, 0.07) 0%, transparent 100%);
  padding-bottom: 0.5rem;
}

/* Content */
.app-content {
  flex: 1;
  padding-top: 1.5rem;
  transition: padding-bottom 0.3s ease;
}
</style>
