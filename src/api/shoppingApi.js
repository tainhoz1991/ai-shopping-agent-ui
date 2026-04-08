import { mockSearch } from '@/mocks/mockData'

const API_BASE_URL =
    import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000'

// ── Mock toggle ───────────────────────────────────────────────────────────────
// Set USE_MOCK = true to run the UI without a live backend.
// The mock returns src/mocks/mockData.js regardless of the query string.

const USE_MOCK = false
    // ─────────────────────────────────────────────────────────────────────────────

/**
 * Search for products via the AI shopping agent server (or mock).
 * Returns the raw server JSON; normalization happens in productService.js.
 * @param {string} query
 * @param {number} maxResults
 * @returns {Promise<Object>}
 */
export async function searchProducts(query, maxResults = 10) {
    if (USE_MOCK) {
        return mockSearch(query)
    }

    const response = await fetch(`${API_BASE_URL}/api/v1/search`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ query, max_results: maxResults })
    })

    if (!response.ok) {
        throw new Error(`Search failed (${response.status}): ${response.statusText}`)
    }

    return response.json()
}