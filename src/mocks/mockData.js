/**
 * @file mockData.js
 * Dummy server response for local development and UI testing.
 * Shape matches the SearchResponse model defined in src/models/searchResponse.js
 *
 * Toggle mock mode in src/api/shoppingApi.js by setting USE_MOCK = true.
 */

// ── Raw dummy payload (mirrors exact server JSON) ─────────────────────────────

const RAW_MOCK_RESPONSE = {
    query: 'running shoes',
    total_product: 12,
    categories: [
        {
            category_name: "Men's Running Shoes",
            category_description:
                'High-performance road and track running shoes for men, built for speed, cushioning, and long-distance comfort.',
            total: 4,
            products: [
                {
                    id: 'B09XVKL2R3',
                    name: 'Nike Air Zoom Pegasus 41 – Black / Anthracite',
                    price: 129.99,
                    url: 'https://www.amazon.com',
                    image_url:
                        'https://i5.walmartimages.com/asr/5858c916-837b-4ba4-983f-58f4cca0e16d.0d2d33e638ee3342617c38b7096d07fb.jpeg?odnHeight=450&odnWidth=450&odnBg=ffffff',
                    source: 'amazon',
                    common: true,
                },
                {
                    id: 'B08MW3PBQR',
                    name: 'Adidas Ultraboost 22 – Core Black / Cloud White',
                    price: 179.95,
                    url: 'https://www.amazon.com',
                    image_url:
                        'https://placehold.co/400x400/1a1a2e/ffffff?text=Adidas+Ultraboost',
                    source: 'amazon',
                    common: false,
                },
                {
                    id: 'ASICS-GEL-K30',
                    name: 'ASICS Gel-Kayano 30 Stability Running Shoe',
                    price: 159.95,
                    url: 'https://www.amazon.com',
                    image_url:
                        'https://placehold.co/400x400/172554/ffffff?text=ASICS+Gel-Kayano',
                    source: 'amazon',
                    common: false,
                },
                {
                    id: 'UA-HOVR-PH3',
                    name: 'Under Armour HOVR Phantom 3 Connected Running Shoe',
                    price: 99.99,
                    url: null,
                    image_url:
                        'https://placehold.co/400x400/14532d/ffffff?text=Under+Armour+HOVR',
                    source: 'walmart',
                    common: false,
                },
            ],
        },
        {
            category_name: "Women's Running Shoes",
            category_description:
                "Lightweight and responsive running shoes designed for women's foot anatomy, from daily trainers to race-day flats.",
            total: 4,
            products: [
                {
                    id: 'WM-BROOKS-GH20',
                    name: "Brooks Ghost 16 Women's Road Running Shoe – Coral / White",
                    price: 139.95,
                    url: 'https://www.amazon.com',
                    image_url:
                        'https://i5.walmartimages.com/asr/71fd927c-df51-485c-9539-3c5a742f937e.5184806d0975ebe3e720d98ddbf17ac5.jpeg?odnHeight=450&odnWidth=450&odnBg=ffffff',
                    source: 'amazon',
                    common: true,
                },
                {
                    id: 'WM-SAUCONY-R15',
                    name: "Saucony Ride 17 Women's Running Shoe – Periwinkle / Silver",
                    price: 134.99,
                    url: 'https://www.amazon.com',
                    image_url:
                        'https://placehold.co/400x400/3730a3/ffffff?text=Saucony+Ride',
                    source: 'amazon',
                    common: false,
                },
                {
                    id: 'WM-NBFRESH-V2',
                    name: "New Balance Fresh Foam X 1080 v13 Women's – Pink Lemonade",
                    price: 164.99,
                    url: null,
                    image_url:
                        'https://placehold.co/400x400/be185d/ffffff?text=New+Balance+1080',
                    source: 'newbalance',
                    common: false,
                },
                {
                    id: 'WM-HOKA-CLIFTON9',
                    name: "HOKA Clifton 9 Women's Road Running Shoe – Stone / Cream",
                    price: 144.95,
                    url: 'https://www.amazon.com',
                    image_url:
                        'https://placehold.co/400x400/d6d3d1/374151?text=HOKA+Clifton',
                    source: 'amazon',
                    common: false,
                },
            ],
        },
        {
            category_name: 'Trail Running',
            category_description:
                'Rugged trail running shoes with aggressive grip, rock protection, and stability for off-road terrain.',
            total: 4,
            products: [
                {
                    id: 'SALOMON-XT6',
                    name: 'Salomon XT-6 Advanced Trail Running Shoe – Black / Pewter',
                    price: 154.99,
                    url: 'https://www.amazon.com',
                    image_url:
                        'https://placehold.co/400x400/292524/ffffff?text=Salomon+XT-6',
                    source: 'amazon',
                    common: true,
                },
                {
                    id: 'BROOKS-CASCADIA17',
                    name: 'Brooks Cascadia 17 Trail Running Shoe – Orange / Ebony',
                    price: 139.95,
                    url: 'https://www.amazon.com',
                    image_url:
                        'https://placehold.co/400x400/c2410c/ffffff?text=Brooks+Cascadia',
                    source: 'amazon',
                    common: false,
                },
                {
                    id: 'MERRELL-MTL-LTR',
                    name: 'Merrell MTL Long Sky 2 Trail Shoe – Jade / Tangerine',
                    price: 119.95,
                    url: null,
                    image_url:
                        'https://placehold.co/400x400/065f46/ffffff?text=Merrell+MTL',
                    source: 'walmart',
                    common: false,
                },
                {
                    id: 'HOKA-SPEEDGOAT5',
                    name: 'HOKA Speedgoat 5 Trail Running Shoe – Dazzling Blue / Nlue',
                    price: 155.00,
                    url: 'https://www.amazon.com',
                    image_url:
                        'https://placehold.co/400x400/1d4ed8/ffffff?text=HOKA+Speedgoat',
                    source: 'amazon',
                    common: false,
                },
            ],
        },
    ],
}

/**
 * Simulate a delayed server response for a given query.
 * Returns the raw payload (not yet normalized) so productService.js
 * can run it through normalizeSearchResponse as it would with a real response.
 * @param {string} query
 * @param {number} [delayMs=800]
 * @returns {Promise<Object>}
 */
export async function mockSearch(query, delayMs = 800) {
    await new Promise(resolve => setTimeout(resolve, delayMs))
    // Reflect the actual query so the UI shows the correct search term
    return { ...RAW_MOCK_RESPONSE, query }
}
