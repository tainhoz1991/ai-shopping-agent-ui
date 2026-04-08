/**
 * @file searchResponse.js
 * Model definitions and normalizers for the AI shopping agent server response.
 *
 * Server response shape:
 * {
 *   query:          string,
 *   total_product:  number,
 *   categories: [
 *     {
 *       category_name:        string,
 *       category_description: string,
 *       total:                number,
 *       products: [
 *         { id, name, price, url, image_url, source, common }
 *       ]
 *     }
 *   ]
 * }
 */

// ── JSDoc typedefs ────────────────────────────────────────────────────────────

/**
 * @typedef {Object} Product
 * @property {string}      id
 * @property {string}      name
 * @property {number}      price
 * @property {string|null} url
 * @property {string|null} image_url
 * @property {string}      source
 * @property {boolean}     common   - true if this is the most representative product in its category
 */

/**
 * @typedef {Object} Category
 * @property {string}    category_name
 * @property {string}    category_description
 * @property {number}    total
 * @property {Product[]} products
 */

/**
 * @typedef {Object} SearchResponse
 * @property {string}     query
 * @property {number}     total_product
 * @property {Category[]} categories
 */

// ── Normalizers ───────────────────────────────────────────────────────────────

/**
 * Normalize a raw product object from the server into a typed Product.
 * @param {Object} raw
 * @returns {Product}
 */
export function normalizeProduct(raw) {
    return {
        id:        String(raw.id ?? ''),
        name:      raw.name ?? '',
        price:     Number(raw.price) || 0,
        url:       raw.url ?? null,
        image_url: raw.image_url ?? null,
        source:    raw.source ?? '',
        common:    raw.common === true,
    }
}

/**
 * Normalize a raw category object from the server into a typed Category.
 * @param {Object} raw
 * @returns {Category}
 */
export function normalizeCategory(raw) {
    const products = Array.isArray(raw.products)
        ? raw.products.map(normalizeProduct)
        : []
    return {
        category_name:        raw.category_name ?? '',
        category_description: raw.category_description ?? '',
        total:                raw.total ?? products.length,
        products,
    }
}

/**
 * Normalize the raw server response into a typed SearchResponse.
 * Accepts the full wrapped object `{ query, total_product, categories }`.
 * @param {Object} raw
 * @param {string} [fallbackQuery] - original query string used if server omits it
 * @returns {SearchResponse}
 */
export function normalizeSearchResponse(raw, fallbackQuery = '') {
    const categories = Array.isArray(raw.categories)
        ? raw.categories.map(normalizeCategory)
        : []
    return {
        query:         raw.query ?? fallbackQuery,
        total_product: raw.total_product ?? categories.reduce((s, c) => s + c.total, 0),
        categories,
    }
}
