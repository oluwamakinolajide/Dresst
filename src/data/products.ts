export type Gender = 'Men' | 'Women' | 'Unisex';
export type Category = 'Clothing' | 'Bags' | 'Watches';

export interface Product {
  id: string;
  name: string;
  gender: Gender;
  category: Category;
  subCategory: string;
  price: number;
  originalPrice?: number;
  description: string;
  images: string[];
  colors: string[];
  sizes: string[];
  stock: number;
  isNew?: boolean;
  isTrending?: boolean;
  rating: number;
  reviews: number;
}

export const MOCK_PRODUCTS: Product[] = [
  // Men - Clothing
  {
    id: 'm-c-1',
    name: 'The Oxford Tailored Shirt',
    gender: 'Men',
    category: 'Clothing',
    subCategory: 'Shirts',
    price: 35000,
    originalPrice: 45000,
    description: 'A premium cotton oxford shirt tailored for a modern, sharp fit. Perfect for both office wear and smart-casual weekends. Breathable, wrinkle-resistant finish.',
    images: [
      'https://images.unsplash.com/photo-1596755094514-f87e32f85f26?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1602810318383-e386cc2a3ce3?auto=format&fit=crop&q=80&w=800'
    ],
    colors: ['White', 'Light Blue', 'Navy'],
    sizes: ['S', 'M', 'L', 'XL'],
    stock: 24,
    isTrending: true,
    rating: 4.8,
    reviews: 124,
  },
  {
    id: 'm-c-2',
    name: 'Minimalist Urban Trouser',
    gender: 'Men',
    category: 'Clothing',
    subCategory: 'Trousers',
    price: 42000,
    description: 'Sleek, lightweight trousers featuring a subtle stretch for all-day comfort. The minimalist design makes it incredibly versatile.',
    images: [
      'https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1560243563-062bfc001d68?auto=format&fit=crop&q=80&w=800'
    ],
    colors: ['Black', 'Charcoal', 'Olive'],
    sizes: ['30', '32', '34', '36'],
    stock: 12,
    rating: 4.6,
    reviews: 89,
  },
  {
    id: 'm-c-3',
    name: 'Heavyweight Streetwear Hoodie',
    gender: 'Men',
    category: 'Clothing',
    subCategory: 'Casual',
    price: 55000,
    description: 'Crafted from 400gsm premium organic cotton, this boxy hoodie gives you the perfect streetwear silhouette while keeping you incredibly warm.',
    images: [
      'https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&q=80&w=800'
    ],
    colors: ['Cream', 'Black', 'Emerald'],
    sizes: ['M', 'L', 'XL'],
    stock: 5,
    isNew: true,
    rating: 4.9,
    reviews: 42,
  },
  // Women - Clothing
  {
    id: 'w-c-1',
    name: 'Silk Slip Midi Dress',
    gender: 'Women',
    category: 'Clothing',
    subCategory: 'Dresses',
    price: 65000,
    originalPrice: 80000,
    description: 'Elegance personified. Made from 100% Mulberry silk, this slip dress drapes beautifully across the body. Featuring a cowl neckline and adjustable straps.',
    images: [
      'https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1596783074918-c84cb06531ca?auto=format&fit=crop&q=80&w=800'
    ],
    colors: ['Champagne', 'Midnight Black', 'Ruby Red'],
    sizes: ['XS', 'S', 'M', 'L'],
    stock: 8,
    isTrending: true,
    rating: 4.9,
    reviews: 215,
  },
  {
    id: 'w-c-2',
    name: 'Oversized Linen Blazer',
    gender: 'Women',
    category: 'Clothing',
    subCategory: 'Outerwear',
    price: 72000,
    description: 'The ultimate power piece. This relaxed fit, naturally breathable linen blazer elevates any casual or formal outfit.',
    images: [
      'https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?auto=format&fit=crop&q=80&w=800'
    ],
    colors: ['Beige', 'Black', 'Sage'],
    sizes: ['S', 'M', 'L'],
    stock: 15,
    isNew: true,
    rating: 4.7,
    reviews: 56,
  },
  {
    id: 'w-c-3',
    name: 'High-Rise Wide Leg Trousers',
    gender: 'Women',
    category: 'Clothing',
    subCategory: 'Trousers',
    price: 48000,
    description: 'Tailored perfectly to cinch the waist and flow elegantly to the floor. Pair with heels for a dominating look.',
    images: [
      'https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&q=80&w=800'
    ],
    colors: ['White', 'Navy', 'Camel'],
    sizes: ['UK 6', 'UK 8', 'UK 10', 'UK 12', 'UK 14'],
    stock: 30,
    rating: 4.5,
    reviews: 112,
  },
  // Bags
  {
    id: 'u-b-1',
    name: 'The Signature Leather Tote',
    gender: 'Women',
    category: 'Bags',
    subCategory: 'Totes',
    price: 120000,
    originalPrice: 150000,
    description: 'Spacious enough for a 15-inch laptop, stylish enough for a night out. Crafted from full-grain Italian leather that ages perfectly.',
    images: [
      'https://images.unsplash.com/photo-1590874103328-eac38a683ce7?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1584916201218-f4242ceb4809?auto=format&fit=crop&q=80&w=800'
    ],
    colors: ['Tan', 'Black', 'Burgundy'],
    sizes: ['One Size'],
    stock: 4,
    isTrending: true,
    rating: 5.0,
    reviews: 405,
  },
  {
    id: 'u-b-2',
    name: 'Urban Crossbody Bag',
    gender: 'Unisex',
    category: 'Bags',
    subCategory: 'Crossbody',
    price: 35000,
    description: 'Designed for the city commuter. Water-resistant zippers, hidden pockets, and a sleek profile.',
    images: [
      'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&q=80&w=800'
    ],
    colors: ['Matte Black', 'Olive'],
    sizes: ['One Size'],
    stock: 50,
    rating: 4.6,
    reviews: 78,
  },
  // Watches
  {
    id: 'u-w-1',
    name: 'Chronograph Royal Gold',
    gender: 'Men',
    category: 'Watches',
    subCategory: 'Chronograph',
    price: 185000,
    description: 'A striking statement piece. Featuring a 42mm face, sapphire crystal, and precise Japanese quartz movement. Waterproof up to 50ATM.',
    images: [
      'https://images.unsplash.com/photo-1524592094714-0f0654e20314?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1522312346375-d1a52e2b99b3?auto=format&fit=crop&q=80&w=800'
    ],
    colors: ['Gold/Black', 'Gold/White'],
    sizes: ['42mm'],
    stock: 2,
    isTrending: true,
    rating: 4.8,
    reviews: 310,
  },
  {
    id: 'u-w-2',
    name: 'Minimalist Mesh Watch',
    gender: 'Women',
    category: 'Watches',
    subCategory: 'Minimalist',
    price: 85000,
    description: 'Ultra-thin 32mm profile with an elegant rose gold mesh strap. Everyday luxury at its finest.',
    images: [
      'https://images.unsplash.com/photo-1508656986401-cc3c383606ee?auto=format&fit=crop&q=80&w=800'
    ],
    colors: ['Rose Gold', 'Silver'],
    sizes: ['32mm'],
    stock: 18,
    isNew: true,
    rating: 4.7,
    reviews: 142,
  }
];
