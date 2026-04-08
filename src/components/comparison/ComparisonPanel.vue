<template>
  <!-- Sticky bottom bar (always visible when items selected) -->
  <Teleport to="body">
    <Transition name="slide-up">
      <div v-if="products.length" class="compare-bar" role="region" aria-label="Comparison bar">
        <div class="compare-bar__inner container">
          <div class="compare-bar__thumbs">
            <div
              v-for="product in products"
              :key="product.id"
              class="compare-bar__thumb"
              :title="product.name"
            >
              <img
                :src="product.image_url || FALLBACK_IMAGE"
                :alt="product.name"
                @error="e => e.target.src = FALLBACK_IMAGE"
              />
              <button
                class="compare-bar__remove"
                :aria-label="`Remove ${product.name}`"
                @click="$emit('remove', product.id)"
              >
                ×
              </button>
            </div>
          </div>

          <div class="compare-bar__actions">
            <span class="compare-bar__label">
              <strong>{{ products.length }}</strong>
              {{ products.length === 1 ? 'product' : 'products' }} selected
              <span class="compare-bar__hint">(max 4)</span>
            </span>
            <button
              class="btn btn--primary"
              :disabled="products.length < 2"
              :title="products.length < 2 ? 'Select at least 2 products to compare' : ''"
              @click="showModal = true"
            >
              Compare Now
            </button>
            <button class="btn btn--ghost" @click="$emit('clear')">Clear All</button>
          </div>
        </div>
      </div>
    </Transition>

    <!-- Comparison modal -->
    <Transition name="fade">
      <div
        v-if="showModal && products.length >= 2"
        class="modal-backdrop"
        role="dialog"
        aria-modal="true"
        aria-label="Product comparison"
        @click.self="showModal = false"
      >
        <div class="modal">
          <div class="modal__header">
            <h2 class="modal__title">Compare Products</h2>
            <button
              class="modal__close"
              aria-label="Close comparison"
              @click="showModal = false"
            >
              ×
            </button>
          </div>

          <div class="modal__body">
            <div class="compare-table">
              <!-- Images row -->
              <div class="compare-table__row compare-table__row--images">
                <div class="compare-table__label">Product</div>
                <div
                  v-for="product in products"
                  :key="product.id"
                  class="compare-table__cell"
                >
                  <img
                    :src="product.image_url || FALLBACK_IMAGE"
                    :alt="product.name"
                    class="compare-table__img"
                    @error="e => e.target.src = FALLBACK_IMAGE"
                  />
                  <p class="compare-table__name">{{ product.name }}</p>
                </div>
              </div>

              <!-- Price row -->
              <div class="compare-table__row">
                <div class="compare-table__label">Price</div>
                <div
                  v-for="product in products"
                  :key="product.id"
                  class="compare-table__cell"
                >
                  <span
                    class="compare-table__price"
                    :class="{ 'compare-table__price--best': product.id === lowestPriceId }"
                  >
                    {{ formatPrice(product) }}
                  </span>
                  <span v-if="product.id === lowestPriceId" class="best-badge">Best Price</span>
                </div>
              </div>

              <!-- Category row (only shown when at least one product has a category) -->
              <div v-if="hasAnyCategory" class="compare-table__row">
                <div class="compare-table__label">Category</div>
                <div
                  v-for="product in products"
                  :key="product.id"
                  class="compare-table__cell"
                >
                  <span v-if="product.category" class="category-tag">{{ product.category }}</span>
                  <span v-else class="text-muted">—</span>
                </div>
              </div>

              <!-- Source row -->
              <div class="compare-table__row">
                <div class="compare-table__label">Store</div>
                <div
                  v-for="product in products"
                  :key="product.id"
                  class="compare-table__cell"
                >
                  <span class="source-badge" :class="`source-badge--${product.source}`">
                    {{ product.source }}
                  </span>
                </div>
              </div>

              <!-- Link row -->
              <div class="compare-table__row">
                <div class="compare-table__label">Link</div>
                <div
                  v-for="product in products"
                  :key="product.id"
                  class="compare-table__cell"
                >
                  <a
                    v-if="product.url"
                    :href="product.url"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="view-link"
                  >
                    View product ↗
                  </a>
                  <span v-else class="text-muted">—</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<script setup>
import { ref, computed } from 'vue'
import { FALLBACK_IMAGE, formatPrice } from '@/models/product'

const props = defineProps({
  products: { type: Array, required: true }
})

defineEmits(['remove', 'clear'])

const showModal = ref(false)

const lowestPriceId = computed(() => {
  if (!props.products.length) return null
  return props.products.reduce((min, p) => p.price < min.price ? p : min).id
})

const hasAnyCategory = computed(() => props.products.some(p => p.category))
</script>

<style scoped>
/* ── Compare bar ────────────────────────────────────────────────── */
.compare-bar {
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  background: var(--surface);
  border-top: 1px solid var(--border);
  box-shadow: 0 -4px 20px rgba(0, 0, 0, 0.1);
  z-index: 100;
  padding: 0.75rem 1rem;
}

.compare-bar__inner {
  display: flex;
  align-items: center;
  gap: 1.25rem;
  flex-wrap: wrap;
}

.compare-bar__thumbs {
  display: flex;
  gap: 0.6rem;
  flex-wrap: wrap;
}

.compare-bar__thumb {
  position: relative;
  width: 48px;
  height: 48px;
  border-radius: var(--radius-sm);
  overflow: visible;
  flex-shrink: 0;
}

.compare-bar__thumb img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  border-radius: var(--radius-sm);
  border: 2px solid var(--primary);
}

.compare-bar__remove {
  position: absolute;
  top: -6px;
  right: -6px;
  width: 18px;
  height: 18px;
  border-radius: 50%;
  background: var(--color-danger, #ef4444);
  color: #fff;
  border: none;
  font-size: 0.8rem;
  line-height: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0;
  transition: transform var(--transition);
}

.compare-bar__remove:hover {
  transform: scale(1.15);
}

.compare-bar__actions {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  flex-wrap: wrap;
  margin-left: auto;
}

.compare-bar__label {
  font-size: 0.875rem;
  color: var(--text-muted);
}

.compare-bar__hint {
  font-size: 0.75rem;
  color: var(--text-muted);
}

/* Shared buttons */
.btn {
  padding: 0.5rem 1.2rem;
  border-radius: 50px;
  font-size: 0.875rem;
  font-weight: 600;
  font-family: inherit;
  border: none;
  transition: all var(--transition);
}

.btn--primary {
  background: var(--primary);
  color: #fff;
}

.btn--primary:hover:not(:disabled) {
  background: var(--primary-dark);
}

.btn--primary:disabled {
  opacity: 0.45;
  cursor: not-allowed;
}

.btn--ghost {
  background: transparent;
  color: var(--text-muted);
  border: 1.5px solid var(--border);
}

.btn--ghost:hover {
  color: var(--text);
  border-color: var(--text-muted);
}

/* ── Modal ────────────────────────────────────────────────────────── */
.modal-backdrop {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.55);
  z-index: 200;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 1rem;
}

.modal {
  background: var(--surface);
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-lg);
  width: 100%;
  max-width: 960px;
  max-height: 85vh;
  display: flex;
  flex-direction: column;
  overflow: hidden;
}

.modal__header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 1.25rem 1.5rem;
  border-bottom: 1px solid var(--border);
  flex-shrink: 0;
}

.modal__title {
  font-size: 1.2rem;
  font-weight: 700;
}

.modal__close {
  width: 2rem;
  height: 2rem;
  border-radius: 50%;
  border: none;
  background: var(--bg);
  color: var(--text-muted);
  font-size: 1.3rem;
  line-height: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: background var(--transition), color var(--transition);
}

.modal__close:hover {
  background: var(--border);
  color: var(--text);
}

.modal__body {
  overflow-y: auto;
  padding: 1.5rem;
}

/* Compare table */
.compare-table {
  width: 100%;
  overflow-x: auto;
}

.compare-table__row {
  display: grid;
  grid-template-columns: 120px repeat(var(--cols, 4), 1fr);
  gap: 1px;
  background: var(--border);
  border-radius: var(--radius-sm);
  overflow: hidden;
  margin-bottom: 1px;
}

.compare-table__row--images {
  --cols: 4;
  align-items: start;
}

.compare-table__label {
  background: var(--bg);
  padding: 1rem;
  font-size: 0.8rem;
  font-weight: 600;
  color: var(--text-muted);
  text-transform: uppercase;
  letter-spacing: 0.05em;
  display: flex;
  align-items: center;
}

.compare-table__cell {
  background: var(--surface);
  padding: 1rem;
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  gap: 0.4rem;
}

.compare-table__img {
  width: 120px;
  height: 120px;
  object-fit: cover;
  border-radius: var(--radius-sm);
  border: 1px solid var(--border);
}

.compare-table__name {
  font-size: 0.8rem;
  color: var(--text);
  font-weight: 500;
  line-height: 1.4;
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.compare-table__price {
  font-size: 1.2rem;
  font-weight: 700;
  color: var(--text);
}

.compare-table__price--best {
  color: var(--success);
}

.best-badge {
  font-size: 0.7rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  background: #dcfce7;
  color: var(--success);
  padding: 0.15rem 0.5rem;
  border-radius: 50px;
}

.category-tag {
  font-size: 0.75rem;
  font-weight: 600;
  padding: 0.2rem 0.6rem;
  border-radius: 50px;
  background: rgba(108, 99, 255, 0.1);
  color: var(--primary);
}

.source-badge {
  font-size: 0.75rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  padding: 0.2rem 0.6rem;
  border-radius: 50px;
  background: rgba(0, 0, 0, 0.06);
  color: var(--text);
}

.source-badge--walmart   { background: rgba(0, 113, 206, 0.12); color: #0071ce; }
.source-badge--amazon    { background: rgba(255, 153, 0, 0.15); color: #c5620a; }
.source-badge--newbalance{ background: rgba(231, 50, 50, 0.12); color: #c03333; }

.view-link {
  font-size: 0.8rem;
  color: var(--primary);
  font-weight: 500;
  text-decoration: none;
}

.view-link:hover {
  text-decoration: underline;
}

.text-muted {
  color: var(--text-muted);
  font-size: 0.875rem;
}

/* Transitions */
.slide-up-enter-active,
.slide-up-leave-active {
  transition: transform 0.3s ease, opacity 0.25s ease;
}

.slide-up-enter-from,
.slide-up-leave-to {
  transform: translateY(100%);
  opacity: 0;
}

.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.2s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}

@media (max-width: 600px) {
  .compare-bar__actions {
    margin-left: 0;
    width: 100%;
  }

  .modal__body {
    padding: 1rem;
  }

  .compare-table__row {
    grid-template-columns: 80px repeat(var(--cols, 4), 1fr);
  }

  .compare-table__img {
    width: 80px;
    height: 80px;
  }
}
</style>
