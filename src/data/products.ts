export type Product = { id: string; slug: string; name: { id: string; en: string }; priceIDR: number; stock: number; sizes?: string[] };

export const products: Product[] = [
  { id: 'p1', slug: 'kaos-matapanah', name: { id: 'Kaos Matapanah', en: 'Matapanah T-Shirt' }, priceIDR: 150000, stock: 20, sizes: ['S', 'M', 'L'] },
  { id: 'p2', slug: 'topi-matapanah', name: { id: 'Topi Matapanah', en: 'Matapanah Cap' }, priceIDR: 85000, stock: 15 },
  { id: 'p3', slug: 'sticker-pack', name: { id: 'Sticker Pack', en: 'Sticker Pack' }, priceIDR: 25000, stock: 50 },
];

export function getProductBySlug(slug: string) { return products.find((p) => p.slug === slug); }
export function getProductById(id: string) { return products.find((p) => p.id === id); }