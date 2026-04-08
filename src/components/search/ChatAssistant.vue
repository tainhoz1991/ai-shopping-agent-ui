<template>
  <section class="chat-assistant">
    <div class="chat-hero">
      <div class="chat-hero__icon" aria-hidden="true">✨</div>
      <h1 class="chat-hero__title">AI Shopping Assistant</h1>
      <p class="chat-hero__subtitle">
        Describe what you're looking for in plain English — I'll find the best matches for you.
      </p>
    </div>

    <form class="search-form" @submit.prevent="handleSubmit">
      <div class="search-box" :class="{ 'search-box--loading': loading }">
        <span class="search-box__icon" aria-hidden="true">🔍</span>
        <input
          ref="inputRef"
          v-model="inputValue"
          type="text"
          class="search-box__input"
          placeholder='e.g. "comfortable running shoes under $50" or "waterproof hiking boots"'
          :disabled="loading"
          autocomplete="off"
          aria-label="Search for products"
        />
        <button
          type="submit"
          class="search-box__btn"
          :disabled="loading || !inputValue.trim()"
          aria-label="Search"
        >
          <span v-if="loading" class="spinner" aria-hidden="true"></span>
          <span v-else>Search</span>
        </button>
      </div>
    </form>

    <div v-if="recentQueries.length" class="recent-queries" aria-label="Recent searches">
      <span class="recent-queries__label">Recent:</span>
      <button
        v-for="q in recentQueries"
        :key="q"
        class="chip"
        @click="$emit('search', q)"
      >
        {{ q }}
      </button>
    </div>
  </section>
</template>

<script setup>
import { ref } from 'vue'

const props = defineProps({
  loading: { type: Boolean, default: false },
  recentQueries: { type: Array, default: () => [] }
})

const emit = defineEmits(['search'])

const inputValue = ref('')
const inputRef = ref(null)

function handleSubmit() {
  const trimmed = inputValue.value.trim()
  if (!trimmed || props.loading) return
  emit('search', trimmed)
  inputValue.value = ''
}
</script>

<style scoped>
.chat-assistant {
  padding: 2.5rem 1rem 1.5rem;
  text-align: center;
}

.chat-hero {
  margin-bottom: 1.75rem;
}

.chat-hero__icon {
  font-size: 2.5rem;
  line-height: 1;
  margin-bottom: 0.75rem;
}

.chat-hero__title {
  font-size: 1.875rem;
  font-weight: 700;
  color: var(--text);
  margin-bottom: 0.5rem;
  letter-spacing: -0.02em;
}

.chat-hero__subtitle {
  font-size: 1rem;
  color: var(--text-muted);
  max-width: 540px;
  margin: 0 auto;
}

/* Search box */
.search-form {
  max-width: 720px;
  margin: 0 auto;
}

.search-box {
  display: flex;
  align-items: center;
  background: var(--surface);
  border: 2px solid var(--border);
  border-radius: 50px;
  padding: 0.35rem 0.35rem 0.35rem 1.25rem;
  box-shadow: var(--shadow-md);
  transition: border-color var(--transition), box-shadow var(--transition);
}

.search-box:focus-within {
  border-color: var(--primary);
  box-shadow: 0 0 0 4px rgba(108, 99, 255, 0.15);
}

.search-box--loading {
  opacity: 0.7;
}

.search-box__icon {
  font-size: 1.1rem;
  margin-right: 0.75rem;
  flex-shrink: 0;
  color: var(--text-muted);
}

.search-box__input {
  flex: 1;
  border: none;
  outline: none;
  background: transparent;
  font-size: 0.95rem;
  font-family: inherit;
  color: var(--text);
  min-width: 0;
}

.search-box__input::placeholder {
  color: var(--text-muted);
}

.search-box__input:disabled {
  cursor: not-allowed;
}

.search-box__btn {
  flex-shrink: 0;
  background: var(--primary);
  color: #fff;
  border: none;
  border-radius: 50px;
  padding: 0.6rem 1.5rem;
  font-size: 0.875rem;
  font-weight: 600;
  font-family: inherit;
  transition: background var(--transition), transform var(--transition);
  min-width: 90px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.search-box__btn:hover:not(:disabled) {
  background: var(--primary-dark);
  transform: translateY(-1px);
}

.search-box__btn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
  transform: none;
}

/* Spinner */
.spinner {
  width: 16px;
  height: 16px;
  border: 2px solid rgba(255, 255, 255, 0.4);
  border-top-color: #fff;
  border-radius: 50%;
  animation: spin 0.7s linear infinite;
  display: inline-block;
}

@keyframes spin {
  to { transform: rotate(360deg); }
}

/* Recent queries */
.recent-queries {
  display: flex;
  align-items: center;
  justify-content: center;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin-top: 1rem;
}

.recent-queries__label {
  font-size: 0.8rem;
  color: var(--text-muted);
  font-weight: 500;
}

.chip {
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: 50px;
  padding: 0.3rem 0.9rem;
  font-size: 0.8rem;
  color: var(--text);
  font-family: inherit;
  transition: background var(--transition), border-color var(--transition), color var(--transition);
}

.chip:hover {
  background: var(--primary-light);
  border-color: var(--primary);
  color: var(--primary);
}

@media (max-width: 600px) {
  .chat-hero__title {
    font-size: 1.5rem;
  }

  .search-box__btn {
    padding: 0.6rem 1rem;
    min-width: 75px;
  }
}
</style>
