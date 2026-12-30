export type Product = {
  id: string;
  slug: string;
  name: { id: string; en: string };
  description: { id: string; en: string };
  sizeChart?: { id: string; en: string };
  priceIDR: number;
  stock: number;
  sizes?: string[];
};

export const products: Product[] = [
  {
    id: 'p1',
    slug: 'kaos-matapanah',
    name: { id: 'Kaos Matapanah', en: 'Matapanah T-Shirt' },
    description: {
      id: 'Kaos paddock katun combed 24s dengan sablon grafis Matapanah.',
      en: '24s combed cotton paddock tee with Matapanah graphic print.',
    },
    sizeChart: {
      id: 'S (48x68 cm) • M (51x71 cm) • L (54x74 cm)',
      en: 'S (48x68 cm) • M (51x71 cm) • L (54x74 cm)',
    },
    priceIDR: 150000,
    stock: 20,
    sizes: ['S', 'M', 'L'],
  },
  {
    id: 'p2',
    slug: 'topi-matapanah',
    name: { id: 'Topi Matapanah', en: 'Matapanah Cap' },
    description: {
      id: 'Topi track adjustable dengan bordir emblem heksagonal Matapanah.',
      en: 'Adjustable track cap with embroidered Matapanah hexagonal emblem.',
    },
    priceIDR: 85000,
    stock: 15,
  },
  {
    id: 'p3',
    slug: 'sticker-pack',
    name: { id: 'Sticker Pack', en: 'Sticker Pack' },
    description: {
      id: 'Paket stiker vinyl tahan cuaca untuk helm, fairing, dan paddock box.',
      en: 'Weatherproof vinyl sticker pack for helmets, fairings, and paddock boxes.',
    },
    priceIDR: 25000,
    stock: 50,
  },
];

export function getProductBySlug(slug: string) { return products.find((p) => p.slug === slug); }
export function getProductById(id: string) { return products.find((p) => p.id === id); }
