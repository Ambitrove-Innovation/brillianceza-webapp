// src/feature/data/product.ts
// Product catalogue and Black Friday promotional schedule

/**
 * Black Friday Tiered Markdown Schedule
 * ──────────────────────────────────────────────────────────────
 * Tier 1 (Starts 25 Nov): 18% off R349 items (besides Reflector)
 * Tier 2 (Starts 26 Nov): 30% off R279 items
 * Tier 3 (Starts 27 Nov): Cap 40% off, Bottoms 20% off, Reflector Shirt 14% off
 * All deals run through Monday 30 Nov 23:59:59 (Cyber Monday)
 */
const BLACK_FRIDAY_MARKDOWNS: Record<
  string,
  { salePrice: number; startDate: string; endDate: string }
> = {
  // ── Tier 1: 25 Nov — 18% off R349 items (besides Reflector Shirt) ──
  "gum-elastic-wte-tshirt": {
    salePrice: 286.18,
    startDate: "2026-11-25",
    endDate: "2026-11-30",
  },
  "more-fashion-sweater": {
    salePrice: 286.18,
    startDate: "2026-11-25",
    endDate: "2026-11-30",
  },
  "more-fashion-sweater-blk": {
    salePrice: 286.18,
    startDate: "2026-11-25",
    endDate: "2026-11-30",
  },
  "og-wte-tshirt-pink": {
    salePrice: 286.18,
    startDate: "2026-11-25",
    endDate: "2026-11-30",
  },
  "og-wte-tshirt-white": {
    salePrice: 286.18,
    startDate: "2026-11-25",
    endDate: "2026-11-30",
  },

  // ── Tier 2: 26 Nov — 30% off all R279 items ────────────────────────
  "3bs-tshirt": {
    salePrice: 195.3,
    startDate: "2026-11-26",
    endDate: "2026-11-30",
  },
  "7-ways-brilliance": {
    salePrice: 195.3,
    startDate: "2026-11-26",
    endDate: "2026-11-30",
  },
  "7-ways-brilliance-blk": {
    salePrice: 195.3,
    startDate: "2026-11-26",
    endDate: "2026-11-30",
  },
  "brilliance-essential-purple": {
    salePrice: 195.3,
    startDate: "2026-11-26",
    endDate: "2026-11-30",
  },
  "brilliance-essential-white": {
    salePrice: 195.3,
    startDate: "2026-11-26",
    endDate: "2026-11-30",
  },
  "brilliance-essential-black": {
    salePrice: 195.3,
    startDate: "2026-11-26",
    endDate: "2026-11-30",
  },
  "rainbow-tshirt-white": {
    salePrice: 195.3,
    startDate: "2026-11-26",
    endDate: "2026-11-30",
  },
  "rainbow-tshirt-black": {
    salePrice: 195.3,
    startDate: "2026-11-26",
    endDate: "2026-11-30",
  },

  // ── Tier 3: 27 Nov — Cap 40% off, Bottoms 20% off, Reflector 14% off ──
  "wte-5p": {
    salePrice: 60.0,
    startDate: "2026-11-27",
    endDate: "2026-11-30",
  },
  "reflector-tshirt": {
    salePrice: 300.14,
    startDate: "2026-11-27",
    endDate: "2026-11-30",
  },
  "black-strip-short": {
    salePrice: 224.0,
    startDate: "2026-11-27",
    endDate: "2026-11-30",
  },
  "purple-strip-short": {
    salePrice: 224.0,
    startDate: "2026-11-27",
    endDate: "2026-11-30",
  },
  "blue-strip-short": {
    salePrice: 224.0,
    startDate: "2026-11-27",
    endDate: "2026-11-30",
  },
  "red-strip-short": {
    salePrice: 224.0,
    startDate: "2026-11-27",
    endDate: "2026-11-30",
  },
  "reflector-cargo-pants": {
    salePrice: 319.2,
    startDate: "2026-11-27",
    endDate: "2026-11-30",
  },
  "white-cargo-pants": {
    salePrice: 279.2,
    startDate: "2026-11-27",
    endDate: "2026-11-30",
  },
  "sky-blue-cargo-pants": {
    salePrice: 279.2,
    startDate: "2026-11-27",
    endDate: "2026-11-30",
  },
  "uk-motion-pants-blue": {
    salePrice: 279.2,
    startDate: "2026-11-27",
    endDate: "2026-11-30",
  },
  "uk-motion-pants-black": {
    salePrice: 279.2,
    startDate: "2026-11-27",
    endDate: "2026-11-30",
  },
};

const rawProducts: Product[] = [
  {
    id: "brilliance-grillz-tshirt",
    // Placeholder name — update once the client confirms the official title
    name: "BRILLIANCE GRILLZ T-SHIRT",
    price: 230.0,
    category: "tops",
    images: [
      "brilliance-grillz-tshirt.jpg",
      "brilliance-grillz-tshirt-rack.jpg",
    ],
    sizes: ["Small", "Medium", "Large"],
    colors: ["White", "Black", "Pink", "Blue"],
    fit: null,
    description:
      "Cropped fit tee featuring the bold Brilliance graphic. Available for pre-order now.",
    isPreOrder: true,
  },
  {
    id: "gum-elastic-wte-tshirt",
    name: "Gum Elastic W.T.E. T-SHIRT",
    price: 349.0,
    category: "tops",
    images: ["B91.webp", "B92.webp", "B93.webp"],
    sizes: ["Small", "Medium", "Large", "X-Large", "2X-Large"],
    colors: ["White", "Black", "Light gray"],
    fit: "OVERSIZE",
    description:
      "Customers love its oversize fit, giving Streetwear style all the way.",
  },
  {
    id: "3bs-tshirt",
    name: "3 B'S T-SHIRT",
    price: 279.0,
    category: "tops",
    images: ["B9.webp", "B8.webp", "s4.webp"],
    sizes: ["Small", "Medium", "Large", "X-Large", "2X-Large"],
    colors: ["White", "Black"],
    fit: "OVERSIZE",
    description:
      "Customers love its oversize fit, giving Streetwear style all the way.",
    isSoldOut: true,
  },
  {
    id: "7-ways-brilliance",
    name: "7 WAYS TO BRILLIANCE",
    price: 279.0,
    category: "tops",
    images: ["B2.webp", "B3.webp", "s3.webp"],
    sizes: ["Small", "Medium", "Large", "X-Large", "2X-Large"],
    colors: ["White", "Black"],
    fit: "OVERSIZE",
    description:
      "Customers love its oversize fit, giving Streetwear style all the way.",
  },
  {
    id: "7-ways-brilliance-blk",
    name: "7 WAYS TO BRILLIANCE",
    price: 279.0,
    category: "tops",
    images: ["B50.webp", "B48.webp", "B52.webp"],
    sizes: ["Small", "Medium", "Large", "X-Large", "2X-Large"],
    colors: ["White", "Black"],
    fit: "OVERSIZE",
    description:
      "Customers love its oversize fit, giving Streetwear style all the way.",
  },
  {
    id: "more-fashion-sweater",
    name: "LESS SLEEP-MORE FASHION SWEATER",
    price: 349.0,
    category: "tops",
    images: ["B4.webp", "B5.webp", "s1.webp"],
    sizes: ["Small", "Medium", "Large", "X-Large"],
    colors: ["Red", "Black"],
    fit: "OVERSIZE",
    description: "Comfortable sweater for everyday wear.",
  },
  {
    id: "more-fashion-sweater-blk",
    name: "LESS SLEEP-MORE FASHION SWEATER",
    price: 349.0,
    category: "tops",
    images: ["B24.webp", "B25.webp", "B38.webp"],
    sizes: ["Small", "Medium", "Large", "X-Large"],
    colors: ["Black", "Red"],
    fit: "OVERSIZE",
    description: "Comfortable sweater for everyday wear.",
  },
  {
    id: "brilliance-essential-purple",
    name: "BRILLIANCE ESSENTIAL",
    price: 279.0,
    category: "tops",
    images: ["B32.webp", "B40.webp", "B36.webp"],
    sizes: ["Small", "Medium", "Large", "X-Large", "2X-Large"],
    colors: ["Purple", "White", "Black"],
    fit: "OVERSIZE",
    description:
      "Customers love its oversize fit, giving Streetwear style all the way.",
  },
  {
    id: "brilliance-essential-white",
    name: "BRILLIANCE ESSENTIAL",
    price: 279.0,
    category: "tops",
    images: ["B57.webp", "B42.webp", "B53.webp"],
    sizes: ["Small", "Medium", "Large", "X-Large", "2X-Large"],
    colors: ["White", "Black", "Purple"],
    fit: "OVERSIZE",
    description:
      "Customers love its oversize fit, giving Streetwear style all the way.",
  },
  {
    id: "brilliance-essential-black",
    name: "BRILLIANCE ESSENTIAL",
    price: 279.0,
    category: "tops",
    images: ["B51.webp", "B55.webp", "B56.webp"],
    sizes: ["Small", "Medium", "Large", "X-Large", "2X-Large"],
    colors: ["Black", "White", "Purple"],
    fit: "OVERSIZE",
    description:
      "Customers love its oversize fit, giving Streetwear style all the way.",
    markdown: {
      salePrice: 200.0,
      startDate: "2026-07-30",
      endDate: "2026-08-05",
    },
  },
  {
    id: "rainbow-tshirt-white",
    name: "RAINBOW T-SHIRT",
    price: 279.0,
    category: "tops",
    images: ["B26.webp", "B27.webp", "B44.webp"],
    sizes: ["Small", "Medium", "Large", "X-Large", "2X-Large"],
    colors: ["White", "Black"],
    fit: "OVERSIZE",
    description:
      "Customers love its oversize fit, giving Streetwear style all the way.",
  },
  {
    id: "rainbow-tshirt-black",
    name: "RAINBOW T-SHIRT",
    price: 279.0,
    category: "tops",
    images: ["B29.webp", "B35.webp", "B37.webp"],
    sizes: ["Small", "Medium", "Large", "X-Large", "2X-Large"],
    colors: ["Black", "White"],
    fit: "OVERSIZE",
    description:
      "Customers love its oversize fit, giving Streetwear style all the way.",
  },
  {
    id: "og-wte-tshirt-pink",
    name: "OG W.T.E T-SHIRT",
    price: 349.0,
    category: "tops",
    images: ["B16.webp", "B15.webp", "B14.webp"],
    sizes: ["Small", "Medium", "Large", "X-Large", "2X-Large"],
    colors: ["Pink", "White", "Black"],
    fit: "OVERSIZE",
    description:
      "Customers love its oversize fit, giving Streetwear style all the way.",
  },
  {
    id: "og-wte-tshirt-white",
    name: "OG W.T.E T-SHIRT",
    price: 349.0,
    category: "tops",
    images: ["B46.webp", "B43.webp", "B39.webp"],
    sizes: ["Small", "Medium", "Large", "X-Large", "2X-Large"],
    colors: ["White", "Black", "Pink"],
    fit: "OVERSIZE",
    description:
      "Customers love its oversize fit, giving Streetwear style all the way.",
  },
  {
    id: "reflector-tshirt",
    name: "REFLECTOR T-SHIRT",
    price: 349.0,
    category: "tops",
    images: ["B1.webp", "B6.webp", "B7.webp"],
    sizes: ["Small", "Medium", "Large", "X-Large", "2X-Large"],
    colors: ["Black"],
    fit: "OVERSIZE",
    description:
      "Customers love its oversize fit, giving Streetwear style all the way.",
  },
  {
    id: "wte-hoodie",
    name: "W.T.E HOODIE",
    price: 399.0,
    category: "tops",
    images: ["B18.webp", "B20.webp", "B17.webp"],
    sizes: ["Small", "Medium", "Large", "X-Large"],
    colors: ["Blue"],
    fit: "RELAXED",
    description: "Comfortable hoodie for casual wear.",
  },
  {
    id: "uk-motion-wear-navy",
    name: "UK MOTION-WEAR",
    price: 799.0,
    category: "tops",
    images: ["B22.webp", "B23.webp", "B30.webp"],
    sizes: ["Small", "Medium", "Large"],
    colors: ["Navy Blue", "Black"],
    fit: "RELAXED",
    description: "Premium motion wear tracksuit.",
  },
  {
    id: "uk-motion-wear-black",
    name: "UK MOTION-WEAR",
    price: 799.0,
    category: "tops",
    images: ["B19.webp", "B45.webp", "B21.webp"],
    sizes: ["Small", "Medium", "Large"],
    colors: ["Black", "Navy Blue"],
    fit: "RELAXED",
    description: "Premium motion wear tracksuit.",
  },
  {
    id: "wte-5p",
    name: "W.T.E 5'p",
    price: 100.0,
    category: "accessories",
    images: ["B13.webp", "B11.webp", "B10.webp"],
    sizes: ["N/A"],
    colors: ["Blue", "Black"],
    fit: null,
    description: "W.T.E cap pack.",
  },
  {
    id: "black-strip-short",
    name: "BLACK STRIP SHORT",
    price: 280.0,
    category: "bottoms",
    images: ["B60.webp", "B83.webp", "B80.webp"],
    sizes: ["Small", "Medium", "Large", "X-Large", "2X-Large"],
    colors: ["Black"],
    fit: "RELAXED",
    description: "Comfortable shorts for everyday wear.",
  },
  {
    id: "purple-strip-short",
    name: "PURPLE STRIP-SHORT",
    price: 280.0,
    category: "bottoms",
    images: ["B89.webp", "B85.webp", "B69.webp"],
    sizes: ["Small", "Medium", "Large", "X-Large", "2X-Large"],
    colors: ["Purple"],
    fit: "RELAXED",
    description: "Stylish purple shorts.",
  },
  {
    id: "blue-strip-short",
    name: "BLUE STRIP-SHORT",
    price: 280.0,
    category: "bottoms",
    images: ["B68.webp", "B72.webp", "B71.webp"],
    sizes: ["Small", "Medium", "Large", "X-Large", "2X-Large"],
    colors: ["Blue"],
    fit: "RELAXED",
    description: "Cool blue shorts for summer.",
  },
  {
    id: "red-strip-short",
    name: "RED STRIP SHORT",
    price: 280.0,
    category: "bottoms",
    images: ["B75.webp", "B74.webp", "B73.webp"],
    sizes: ["Small", "Medium", "Large", "X-Large", "2X-Large"],
    colors: ["Red"],
    fit: "RELAXED",
    description: "Bold red shorts.",
  },
  {
    id: "reflector-cargo-pants",
    name: "REFLECTOR CARGO-PANTS",
    price: 399.0,
    category: "bottoms",
    images: ["B63.webp", "B62.webp", "B59.webp"],
    sizes: ["Small", "Medium", "Large", "X-Large", "2X-Large"],
    colors: ["Black"],
    fit: "RELAXED",
    description: "Stylish cargo pants with reflective details.",
  },
  {
    id: "white-cargo-pants",
    name: "WHITE CARGO-PANTS",
    price: 349.0,
    category: "bottoms",
    images: ["B78.webp", "B76.webp", "B70.webp"],
    sizes: ["Small", "Medium", "Large", "X-Large", "2X-Large"],
    colors: ["White"],
    fit: "RELAXED",
    description: "Clean white cargo pants.",
  },
  {
    id: "sky-blue-cargo-pants",
    name: "SKY BLUE CARGO-PANTS",
    price: 349.0,
    category: "bottoms",
    images: ["B81.webp", "B79.webp", "B82.webp"],
    sizes: ["Small", "Medium", "Large", "X-Large", "2X-Large"],
    colors: ["Sky-Blue"],
    fit: "RELAXED",
    description: "Fresh sky blue cargo pants.",
  },
  {
    id: "uk-motion-pants-blue",
    name: "UK MOTION PANTS",
    price: 349.0,
    category: "bottoms",
    images: ["B49.webp", "B86.webp", "B41.webp"],
    sizes: ["Small", "Medium", "Large", "X-Large", "2X-Large"],
    colors: ["Navy Blue"],
    fit: "RELAXED",
    description: "Comfortable motion pants.",
  },
  {
    id: "uk-motion-pants-black",
    name: "UK MOTION PANTS",
    price: 349.0,
    category: "bottoms",
    images: ["B61.webp", "B87.webp", "B54.webp"],
    sizes: ["Small", "Medium", "Large", "X-Large", "2X-Large"],
    colors: ["Black"],
    fit: "RELAXED",
    description: "Comfortable motion pants.",
  },
  {
    id: "brilliance-lucky-24",
    name: "BRILLIANCE LUCKY 24",
    price: 380.0,
    category: "tops",
    images: [
      "BrillianceLuck24_pic1.webp",
      "BrillianceLuck24_pic2.webp",
      "BrillianceLuck24_pic3.webp",
    ],
    sizes: ["Small", "Medium", "Large", "X-Large", "2X-Large"],
    colors: ["Black", "White"],
    fit: "OVERSIZE",
    description:
      "The Brilliance Lucky 24. Perfect for all weather conditions.",
  },
];

// Export products with Black Friday markdowns merged in seamlessly
export const products: Product[] = rawProducts.map((p) => ({
  ...p,
  markdown: BLACK_FRIDAY_MARKDOWNS[p.id] ?? p.markdown,
}));

// Helper functions
export const getProductById = (id: string): Product | undefined => {
  return products.find((p) => p.id === id);
};

export const getProductsByCategory = (
  category: "tops" | "bottoms" | "accessories",
): Product[] => {
  return products.filter((p) => p.category === category);
};

export const getRandomProducts = (
  count: number,
  excludeId?: string,
): Product[] => {
  let filtered = products;
  if (excludeId) {
    filtered = products.filter((p) => p.id !== excludeId);
  }
  return filtered.sort(() => 0.5 - Math.random()).slice(0, count);
};

export const getFeaturedProducts = (ids: string[]): Product[] => {
  return ids
    .map((id) => getProductById(id))
    .filter((p): p is Product => p !== undefined);
};
