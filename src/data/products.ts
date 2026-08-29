import type { Product } from '@/types/shop';

function image(seed: string) {
  return `https://picsum.photos/seed/${seed}/600/600`;
}

export const products: Product[] = [
  {
    id: 'p1',
    name: 'Aero Wireless Headphones',
    price: 89.99,
    image: image('aero-headphones'),
    category: 'Electronics',
    description:
      'Over-ear wireless headphones with active noise cancellation, 30-hour battery life, and plush memory-foam ear cups for all-day comfort.',
    rating: 4.6,
    stock: 24,
  },
  {
    id: 'p2',
    name: 'Pulse Smartwatch',
    price: 129.0,
    image: image('pulse-smartwatch'),
    category: 'Electronics',
    description:
      'Track workouts, sleep, and heart rate with a bright always-on display and up to 7 days of battery life.',
    rating: 4.3,
    stock: 15,
  },
  {
    id: 'p3',
    name: 'Everyday Canvas Backpack',
    price: 54.5,
    image: image('canvas-backpack'),
    category: 'Accessories',
    description:
      'A durable canvas backpack with a padded laptop sleeve, water-resistant coating, and room for a full day of essentials.',
    rating: 4.8,
    stock: 40,
  },
  {
    id: 'p4',
    name: 'Minimalist Leather Wallet',
    price: 32.0,
    image: image('leather-wallet'),
    category: 'Accessories',
    description:
      'Slim full-grain leather wallet with RFID-blocking card slots and a discreet cash pocket.',
    rating: 4.5,
    stock: 60,
  },
  {
    id: 'p5',
    name: 'Cloudline Running Shoes',
    price: 74.99,
    image: image('running-shoes'),
    category: 'Footwear',
    description:
      'Lightweight running shoes with responsive cushioning and a breathable knit upper built for daily miles.',
    rating: 4.4,
    stock: 32,
  },
  {
    id: 'p6',
    name: 'Classic Denim Jacket',
    price: 68.0,
    image: image('denim-jacket'),
    category: 'Apparel',
    description:
      'A timeless mid-wash denim jacket with a relaxed fit, button front, and durable stitching.',
    rating: 4.2,
    stock: 18,
  },
  {
    id: 'p7',
    name: 'Ceramic Pour-Over Coffee Set',
    price: 42.75,
    image: image('coffee-set'),
    category: 'Home',
    description:
      'A hand-glazed ceramic dripper and mug set for slow, flavorful mornings. Dishwasher safe.',
    rating: 4.7,
    stock: 22,
  },
  {
    id: 'p8',
    name: 'Tabletop Succulent Trio',
    price: 24.99,
    image: image('succulent-trio'),
    category: 'Home',
    description:
      'Three low-maintenance succulents in matching matte ceramic pots, ready to brighten any desk or shelf.',
    rating: 4.9,
    stock: 50,
  },
  {
    id: 'p9',
    name: 'Portable Bluetooth Speaker',
    price: 39.99,
    image: image('bt-speaker'),
    category: 'Electronics',
    description:
      'Pocket-sized speaker with surprisingly big sound, IPX7 waterproofing, and 12 hours of playtime.',
    rating: 4.1,
    stock: 35,
  },
  {
    id: 'p10',
    name: 'Recycled Wool Throw Blanket',
    price: 58.0,
    image: image('wool-blanket'),
    category: 'Home',
    description:
      'A soft, warm throw woven from recycled wool blend, finished with fringe edges in a herringbone pattern.',
    rating: 4.6,
    stock: 27,
  },
  {
    id: 'p11',
    name: 'Trail-Ready Sunglasses',
    price: 45.0,
    image: image('sunglasses'),
    category: 'Accessories',
    description:
      'Polarized lenses with a lightweight, flexible frame built to handle hikes, runs, and everything in between.',
    rating: 4.3,
    stock: 29,
  },
  {
    id: 'p12',
    name: 'Insulated Steel Water Bottle',
    price: 27.5,
    image: image('water-bottle'),
    category: 'Accessories',
    description:
      'Double-wall insulated bottle that keeps drinks cold for 24 hours or hot for 12. 750ml capacity.',
    rating: 4.8,
    stock: 45,
  },
];

export function getProductById(id: string) {
  return products.find((product) => product.id === id);
}

export const categories = Array.from(new Set(products.map((product) => product.category)));
