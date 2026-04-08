<template>
  <div class="category-stack">
    <!-- Image stack with nav arrows -->
    <div class="stack-canvas-wrap">
      <button class="nav-btn nav-btn--prev" @click.stop="prev" aria-label="Previous product">&#8592;</button>

      <div class="stack-canvas">
        <!-- Back-left: clicking brings it to front -->
        <div
          v-if="leftProduct"
          class="stack-card stack-card--left"
          @click.stop="goTo(leftIndex)"
        >
          <img
            :src="leftProduct.image_url || FALLBACK_IMAGE"
            :alt="leftProduct.name"
            class="stack-card__img"
            loading="lazy"
            @error="e => e.target.src = FALLBACK_IMAGE"
          />
        </div>

        <!-- Back-right: clicking brings it to front -->
        <div
          v-if="rightProduct"
          class="stack-card stack-card--right"
          @click.stop="goTo(rightIndex)"
        >
          <img
            :src="rightProduct.image_url || FALLBACK_IMAGE"
            :alt="rightProduct.name"
            class="stack-card__img"
            loading="lazy"
            @error="e => e.target.src = FALLBACK_IMAGE"
          />
        </div>

        <!-- Front -->
        <div v-if="frontProduct" class="stack-card stack-card--front">
          <img
            :src="frontProduct.image_url || FALLBACK_IMAGE"
            :alt="frontProduct.name"
            class="stack-card__img"
            loading="lazy"
            @error="e => e.target.src = FALLBACK_IMAGE"
          />
        </div>
      </div>

      <button class="nav-btn nav-btn--next" @click.stop="next" aria-label="Next product">&#8594;</button>
    </div>

    <!-- Dot indicators -->
    <div v-if="total > 1" class="stack-dots">
      <span
        v-for="(_, i) in dotRange"
        :key="i"
        class="stack-dot"
        :class="{ 'stack-dot--active': i === frontIndex % dotRange.length }"
        @click.stop="goTo(i)"
      />
    </div>

    <!-- Text info -->
    <div class="stack-info">
      <h3 class="stack-name">{{ category.category_name }}</h3>
      <p v-if="category.category_description" class="stack-desc">
        {{ category.category_description }}
      </p>
      <div class="stack-meta">
        <span class="stack-count">
          {{ total }} product{{ total !== 1 ? 's' : '' }}
        </span>
      </div>
      <button class="view-all-btn" @click.stop="$emit('select')">
        View all products &rarr;
      </button>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { FALLBACK_IMAGE, getCommonProduct } from '@/models/product'

const props = defineProps({
  category: { type: Object, required: true }
})

defineEmits(['select'])

const products = computed(() => props.category.products ?? [])
const total    = computed(() => products.value.length)

// Find the "most common" product as the initial front
const initialFront = computed(() => {
  const p = getCommonProduct(products.value)
  return products.value.indexOf(p)
})

const frontIndex = ref(initialFront.value < 0 ? 0 : initialFront.value)

// Cap dots shown to 5 so they don't overflow
const dotRange = computed(() => products.value.slice(0, Math.min(total.value, 5)))

const leftIndex  = computed(() => (frontIndex.value - 1 + total.value) % total.value)
const rightIndex = computed(() => (frontIndex.value + 1) % total.value)

const frontProduct = computed(() => products.value[frontIndex.value] ?? null)
const leftProduct  = computed(() => total.value > 1 ? products.value[leftIndex.value]  : null)
const rightProduct = computed(() => total.value > 2 ? products.value[rightIndex.value] : null)

function prev () { frontIndex.value = leftIndex.value  }
function next () { frontIndex.value = rightIndex.value }
function goTo(i) { frontIndex.value = i }
</script>

<style scoped>
/* ── Outer shell — no card, no border ────────────────────────────────────── */
.category-stack {
  width: 270px;
  flex-shrink: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0;
}

/* ── Stack canvas + nav arrows ────────────────────────────────────────────── */
.stack-canvas-wrap {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  margin-bottom: 0.75rem;
}

.stack-canvas {
  position: relative;
  width: 220px;
  height: 220px;
  flex-shrink: 0;
}

/* ── Navigation arrows ────────────────────────────────────────────────────── */
.nav-btn {
  width: 32px;
  height: 32px;
  border-radius: 50%;
  border: 1.5px solid var(--border);
  background: var(--surface);
  color: var(--text-muted);
  font-size: 1rem;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  transition: background 0.18s, border-color 0.18s, color 0.18s, transform 0.18s;
  line-height: 1;
}

.nav-btn:hover {
  background: var(--primary);
  border-color: var(--primary);
  color: #fff;
  transform: scale(1.1);
}

/* ── Stack cards ──────────────────────────────────────────────────────────── */
.stack-card {
  position: absolute;
  overflow: hidden;
  border-radius: 14px;
  background: #f1f5f9;
  border: 3px solid #fff;
  transition: transform 0.25s ease, box-shadow 0.25s ease;
}

.stack-card__img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

/* Back-left */
.stack-card--left {
  width: 128px;
  height: 128px;
  left: 0;
  bottom: 0;
  transform: rotate(-10deg);
  z-index: 1;
  box-shadow: -3px 6px 18px rgba(0, 0, 0, 0.13);
  cursor: pointer;
}

.stack-card--left:hover {
  transform: rotate(-10deg) scale(1.05);
  box-shadow: -4px 8px 22px rgba(108, 99, 255, 0.22);
}

/* Back-right */
.stack-card--right {
  width: 128px;
  height: 128px;
  right: 0;
  bottom: 0;
  transform: rotate(10deg);
  z-index: 1;
  box-shadow: 3px 6px 18px rgba(0, 0, 0, 0.13);
  cursor: pointer;
}

.stack-card--right:hover {
  transform: rotate(10deg) scale(1.05);
  box-shadow: 4px 8px 22px rgba(108, 99, 255, 0.22);
}

/* Front / center */
.stack-card--front {
  width: 162px;
  height: 162px;
  left: 50%;
  top: 0;
  transform: translateX(-50%);
  z-index: 3;
  border: 4px solid #fff;
  box-shadow: 0 10px 32px rgba(0, 0, 0, 0.2);
  border-radius: 16px;
}

/* ── Dot indicators ───────────────────────────────────────────────────────── */
.stack-dots {
  display: flex;
  gap: 5px;
  margin-bottom: 1.1rem;
}

.stack-dot {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: var(--border);
  cursor: pointer;
  transition: background 0.2s, transform 0.2s;
}

.stack-dot--active {
  background: var(--primary);
  transform: scale(1.3);
}

/* ── Info area ────────────────────────────────────────────────────────────── */
.stack-info {
  width: 100%;
  text-align: center;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.55rem;
}

.stack-name {
  font-size: 1.1rem;
  font-weight: 700;
  color: var(--text);
  line-height: 1.3;
}

.stack-desc {
  font-size: 0.84rem;
  color: var(--text-muted);
  line-height: 1.6;
}

.stack-meta {
  display: flex;
  align-items: center;
  justify-content: center;
}

.stack-count {
  font-size: 0.75rem;
  font-weight: 600;
  color: var(--primary);
  background: rgba(108, 99, 255, 0.1);
  padding: 0.22rem 0.7rem;
  border-radius: 50px;
}

/* ── View all button ──────────────────────────────────────────────────────── */
.view-all-btn {
  margin-top: 0.4rem;
  padding: 0.55rem 1.4rem;
  font-size: 0.85rem;
  font-weight: 600;
  font-family: inherit;
  border-radius: 50px;
  border: 1.5px solid var(--primary);
  background: transparent;
  color: var(--primary);
  cursor: pointer;
  transition: background 0.18s, color 0.18s, transform 0.18s, box-shadow 0.18s;
}

.view-all-btn:hover {
  background: var(--primary);
  color: #fff;
  transform: translateY(-2px);
  box-shadow: 0 6px 18px rgba(108, 99, 255, 0.28);
}
</style>
