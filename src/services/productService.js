import { searchProducts as fetchProducts } from '@/api/shoppingApi'
import { normalizeSearchResponse } from '@/models/searchResponse'

/**
 * Search for products and return a normalized SearchResponse.
 * @param {string} query
 * @param {number} maxResults
 * @returns {Promise<import('@/models/searchResponse').SearchResponse>}
 */
export async function searchProducts(query, maxResults = 10) {
    const raw = await fetchProducts(query, maxResults)
    return normalizeSearchResponse(raw, query)
}
