<template>
  <article
    class="product-card"
    :class="{ 'product-card--compared': isCompared }"
  >
    <div class="product-card__image-wrap">
      <img
        :src="imgSrc"
        :alt="product.name"
        class="product-card__image"
        loading="lazy"
        @error="handleImageError"
      />
      <span class="source-badge" :class="`source-badge--${product.source}`">
        {{ product.source }}
      </span>
      <div v-if="isCompared" class="compared-overlay" aria-hidden="true">
        <span>✓</span>
      </div>
    </div>

    <div class="product-card__body">
      <h3 class="product-card__name">{{ product.name }}</h3>

      <div class="product-card__footer">
        <span class="product-card__price">{{ formattedPrice }}</span>

        <a
          v-if="product.url"
          :href="product.url"
          target="_blank"
          rel="noopener noreferrer"
          class="view-btn"
          :aria-label="`View product on ${product.source}`"
        >
          View
        </a>
      </div>

      <button
        class="compare-btn"
        :class="{ 'compare-btn--active': isCompared, 'compare-btn--disabled': compareDisabled && !isCompared }"
        :disabled="compareDisabled && !isCompared"
        :title="compareDisabled && !isCompared ? 'Max 4 products can be compared at once' : ''"
        @click="$emit('compare-toggle', product)"
      >
        <span aria-hidden="true">{{ isCompared ? '✓' : '+' }}</span>
        {{ isCompared ? 'Remove from compare' : 'Add to compare' }}
      </button>
    </div>
  </article>
</template>

<script setup>
import { ref, computed } from 'vue'
import { FALLBACK_IMAGE, formatPrice } from '@/models/product'

const props = defineProps({
  product: { type: Object, required: true },
  isCompared: { type: Boolean, default: false },
  compareDisabled: { type: Boolean, default: false }
})

defineEmits(['compare-toggle'])

const imgSrc = ref(props.product.image_url || FALLBACK_IMAGE)

function handleImageError() {
  imgSrc.value = FALLBACK_IMAGE
}

const formattedPrice = computed(() => formatPrice(props.product))
</script>

<style scoped>
.product-card {
  background: var(--surface);
  border-radius: var(--radius-md);
  box-shadow: var(--shadow-sm);
  overflow: hidden;
  display: flex;
  flex-direction: column;
  transition: box-shadow var(--transition), transform var(--transition);
  border: 2px solid transparent;
}

.product-card:hover {
  box-shadow: var(--shadow-md);
  transform: translateY(-3px);
}

.product-card--compared {
  border-color: var(--primary);
}

/* Image */
.product-card__image-wrap {
  position: relative;
  aspect-ratio: 1 / 1;
  background: #f8f8f8;
  overflow: hidden;
}

.product-card__image {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.3s ease;
}

.product-card:hover .product-card__image {
  transform: scale(1.04);
}

.compared-overlay {
  position: absolute;
  inset: 0;
  background: rgba(108, 99, 255, 0.12);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 2rem;
  color: var(--primary);
  pointer-events: none;
}

/* Source badge */
.source-badge {
  position: absolute;
  top: 0.5rem;
  left: 0.5rem;
  font-size: 0.7rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  padding: 0.2rem 0.55rem;
  border-radius: 50px;
  background: rgba(0, 0, 0, 0.55);
  color: #fff;
  backdrop-filter: blur(4px);
}

.source-badge--walmart  { background: rgba(0, 113, 206, 0.85); }
.source-badge--amazon   { background: rgba(255, 153, 0, 0.9); color: #111; }
.source-badge--newbalance { background: rgba(231, 50, 50, 0.85); }
.source-badge--ebay     { background: rgba(0, 67, 148, 0.85); }

/* Body */
.product-card__body {
  padding: 0.875rem;
  display: flex;
  flex-direction: column;
  flex: 1;
  gap: 0.5rem;
}

.product-card__name {
  font-size: 0.88rem;
  font-weight: 500;
  color: var(--text);
  line-height: 1.45;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
  flex: 1;
}

.product-card__footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.5rem;
  margin-top: auto;
}

.product-card__price {
  font-size: 1.15rem;
  font-weight: 700;
  color: var(--text);
}

.view-btn {
  font-size: 0.78rem;
  font-weight: 600;
  color: var(--primary);
  text-decoration: none;
  padding: 0.2rem 0.7rem;
  border-radius: var(--radius-sm);
  border: 1px solid var(--primary);
  transition: background var(--transition), color var(--transition);
}

.view-btn:hover {
  background: var(--primary);
  color: #fff;
}

/* Compare button */
.compare-btn {
  width: 100%;
  padding: 0.55rem;
  font-size: 0.8rem;
  font-weight: 600;
  font-family: inherit;
  border-radius: var(--radius-sm);
  border: 1.5px solid var(--border);
  background: transparent;
  color: var(--text-muted);
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.35rem;
  transition: all var(--transition);
}

.compare-btn:hover:not(:disabled):not(.compare-btn--active) {
  border-color: var(--primary);
  color: var(--primary);
  background: var(--primary-light);
}

.compare-btn--active {
  border-color: var(--primary);
  background: var(--primary-light);
  color: var(--primary);
}

.compare-btn--disabled {
  opacity: 0.4;
  cursor: not-allowed;
}
</style>
