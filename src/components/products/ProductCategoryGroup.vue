<template>
  <section class="category-group">
    <h2 class="category-group__title">{{ category }}</h2>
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
  </section>
</template>

<script setup>
import ProductCard from './ProductCard.vue'

defineProps({
  category:       { type: String,   required: true },
  products:       { type: Array,    required: true },
  isInCompare:    { type: Function, required: true },
  compareDisabled:{ type: Boolean,  default: false }
})

defineEmits(['compare-toggle'])
</script>

<style scoped>
.category-group {
  margin-bottom: 2.5rem;
}

.category-group__title {
  font-size: 0.85rem;
  font-weight: 700;
  color: var(--primary);
  text-transform: uppercase;
  letter-spacing: 0.08em;
  padding-bottom: 0.5rem;
  margin-bottom: 1rem;
  border-bottom: 2px solid var(--primary);
  display: inline-block;
}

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
</style>
