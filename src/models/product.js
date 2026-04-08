export const FALLBACK_IMAGE = 'https://placehold.co/400x400/e2e8f0/718096?text=No+Image'

/**
 * Format a product price with its currency symbol.
 * @param {{ price: number, currency?: string }} product
 * @returns {string}
 */
export function formatPrice(product) {
    const symbol = product.currency === 'USD' ? '$' : (product.currency || '$')
    return `${symbol}${Number(product.price).toFixed(2)}`
}

/**
 * Group an array of products by their `category` field.
 * Products without a category are placed under 'Other'.
 * @param {Array} products
 * @returns {Record<string, Array>}
 */
export function groupProductsByCategory(products) {
    const groups = {}
    for (const product of products) {
        const cat = product.category || 'Other'
        if (!groups[cat]) groups[cat] = []
        groups[cat].push(product)
    }
    return groups
}

/**
 * Return the "common" product from a list (common: true), falling back to the first item.
 * @param {Array} products
 * @returns {object|null}
 */
export function getCommonProduct(products) {
    return products.find(p => p.common) || products[0] || null
}
