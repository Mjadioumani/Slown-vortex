import type { Product } from './store';

export const products: Product[] = [
  {
    id: 1, name: 'Dark Dreams Hoodie', price: 15000, oldPrice: 20000, category: 'Hoodies', gender: 'Mixte',
    image: 'https://images.pexels.com/photos/3894527/pexels-photo-3894527.jpeg?auto=compress&cs=tinysrgb&w=700',
    gallery: [
      'https://images.pexels.com/photos/3894527/pexels-photo-3894527.jpeg?auto=compress&cs=tinysrgb&w=900',
      'https://images.pexels.com/photos/20248584/pexels-photo-20248584.jpeg?auto=compress&cs=tinysrgb&w=900',
      'https://images.pexels.com/photos/28701960/pexels-photo-28701960.jpeg?auto=compress&cs=tinysrgb&w=900',
    ],
    sizes: ['S', 'M', 'L', 'XL'], colors: ['Black', 'Grey'], description: 'Oversized hoodie crafted from heavyweight cotton with a faded vintage wash.', material: '100% Heavyweight Cotton 480gsm', rating: 4.8, reviewsCount: 124, soldCount: 340, inStock: true,
  },
  {
    id: 2, name: 'Chaos Club Tee', price: 8000, category: 'T-Shirts', gender: 'Mixte',
    image: 'https://images.pexels.com/photos/1311588/pexels-photo-1311588.jpeg?auto=compress&cs=tinysrgb&w=700',
    gallery: [
      'https://images.pexels.com/photos/1311588/pexels-photo-1311588.jpeg?auto=compress&cs=tinysrgb&w=900',
      'https://images.pexels.com/photos/33919350/pexels-photo-33919350.jpeg?auto=compress&cs=tinysrgb&w=900',
      'https://images.pexels.com/photos/18794647/pexels-photo-18794647.jpeg?auto=compress&cs=tinysrgb&w=900',
    ],
    sizes: ['S', 'M', 'L', 'XL'], colors: ['Black', 'White'], description: 'Statement graphic tee with a relaxed boxy fit. Soft hand-feel cotton.', material: '100% Combed Cotton 240gsm', rating: 4.6, reviewsCount: 89, soldCount: 210, inStock: true,
  },
  {
    id: 3, name: 'Vintage Washed Tee', price: 8500, oldPrice: 12000, category: 'T-Shirts', gender: 'Homme',
    image: 'https://images.pexels.com/photos/33919350/pexels-photo-33919350.jpeg?auto=compress&cs=tinysrgb&w=700',
    gallery: [
      'https://images.pexels.com/photos/33919350/pexels-photo-33919350.jpeg?auto=compress&cs=tinysrgb&w=900',
      'https://images.pexels.com/photos/18794647/pexels-photo-18794647.jpeg?auto=compress&cs=tinysrgb&w=900',
    ],
    sizes: ['M', 'L', 'XL'], colors: ['Black', 'Red'], description: 'Perfectly imperfect vintage-washed tee. Each piece is uniquely faded.', material: '100% Cotton 220gsm', rating: 4.7, reviewsCount: 56, soldCount: 180, inStock: true,
  },
  {
    id: 4, name: 'Utility Cargo Pants', price: 14000, category: 'Pantalons', gender: 'Homme',
    image: 'https://images.pexels.com/photos/28468584/pexels-photo-28468584.jpeg?auto=compress&cs=tinysrgb&w=700',
    gallery: [
      'https://images.pexels.com/photos/28468584/pexels-photo-28468584.jpeg?auto=compress&cs=tinysrgb&w=900',
      'https://images.pexels.com/photos/11232184/pexels-photo-11232184.jpeg?auto=compress&cs=tinysrgb&w=900',
    ],
    sizes: ['28', '30', '32', '34', '36'], colors: ['Black', 'Olive', 'Beige'], description: 'Heavy-duty cargo pants with six pockets and a relaxed straight leg.', material: 'Cotton Twill 320gsm', rating: 4.9, reviewsCount: 42, soldCount: 95, inStock: true,
  },
  {
    id: 5, name: 'Neon Oversized Tee', price: 9000, category: 'T-Shirts', gender: 'Femme',
    image: 'https://images.pexels.com/photos/18794647/pexels-photo-18794647.jpeg?auto=compress&cs=tinysrgb&w=700',
    gallery: [
      'https://images.pexels.com/photos/18794647/pexels-photo-18794647.jpeg?auto=compress&cs=tinysrgb&w=900',
      'https://images.pexels.com/photos/33919350/pexels-photo-33919350.jpeg?auto=compress&cs=tinysrgb&w=900',
    ],
    sizes: ['XS', 'S', 'M', 'L'], colors: ['Black', 'White', 'Lime'], description: 'Drop-shoulder oversized tee with a cropped silhouette. Streetwear staple.', material: '100% Cotton 200gsm', rating: 4.5, reviewsCount: 67, soldCount: 150, inStock: true,
  },
  {
    id: 6, name: 'Essential Hoodie', price: 13000, oldPrice: 17000, category: 'Hoodies', gender: 'Homme',
    image: 'https://images.pexels.com/photos/28701960/pexels-photo-28701960.jpeg?auto=compress&cs=tinysrgb&w=700',
    gallery: [
      'https://images.pexels.com/photos/28701960/pexels-photo-28701960.jpeg?auto=compress&cs=tinysrgb&w=900',
      'https://images.pexels.com/photos/3894527/pexels-photo-3894527.jpeg?auto=compress&cs=tinysrgb&w=900',
    ],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'], colors: ['Black', 'Grey', 'Cream'], description: 'Premium fleece hoodie with a relaxed fit and brushed interior.', material: '80% Cotton 20% Polyester 400gsm', rating: 4.8, reviewsCount: 98, soldCount: 260, inStock: true,
  },
  {
    id: 7, name: 'Shadow Bomber Jacket', price: 22000, category: 'Vestes', gender: 'Homme',
    image: 'https://images.pexels.com/photos/14241847/pexels-photo-14241847.jpeg?auto=compress&cs=tinysrgb&w=700',
    gallery: [
      'https://images.pexels.com/photos/14241847/pexels-photo-14241847.jpeg?auto=compress&cs=tinysrgb&w=900',
      'https://images.pexels.com/photos/8499089/pexels-photo-8499089.jpeg?auto=compress&cs=tinysrgb&w=900',
    ],
    sizes: ['S', 'M', 'L', 'XL'], colors: ['Black'], description: 'Minimalist bomber jacket with matte finish and ribbed cuffs.', material: 'Polyester Nylon Shell', rating: 4.7, reviewsCount: 34, soldCount: 78, inStock: true,
  },
  {
    id: 8, name: 'Street Cap', price: 5000, category: 'Accessoires', gender: 'Mixte',
    image: 'https://images.pexels.com/photos/19411550/pexels-photo-19411550.jpeg?auto=compress&cs=tinysrgb&w=700',
    gallery: [
      'https://images.pexels.com/photos/19411550/pexels-photo-19411550.jpeg?auto=compress&cs=tinysrgb&w=900',
    ],
    sizes: ['One Size'], colors: ['Black', 'White', 'Red'], description: 'Classic six-panel cap with embroidered SLOWN VORTEX logo.', material: '100% Cotton Twill', rating: 4.4, reviewsCount: 45, soldCount: 120, inStock: false,
  },
];

export const categories = [
  { name: 'Hoodies', image: 'https://images.pexels.com/photos/20248584/pexels-photo-20248584.jpeg?auto=compress&cs=tinysrgb&w=700' },
  { name: 'T-Shirts', image: 'https://images.pexels.com/photos/8612656/pexels-photo-8612656.jpeg?auto=compress&cs=tinysrgb&w=700' },
  { name: 'Pantalons', image: 'https://images.pexels.com/photos/11232184/pexels-photo-11232184.jpeg?auto=compress&cs=tinysrgb&w=700' },
  { name: 'Vestes', image: 'https://images.pexels.com/photos/14241847/pexels-photo-14241847.jpeg?auto=compress&cs=tinysrgb&w=700' },
  { name: 'Accessoires', image: 'https://images.pexels.com/photos/19411550/pexels-photo-19411550.jpeg?auto=compress&cs=tinysrgb&w=700' },
];

export const collections = [
  { name: 'Midnight Essentials', description: 'All-black everything. The foundation of every wardrobe.', image: 'https://images.pexels.com/photos/3894527/pexels-photo-3894527.jpeg?auto=compress&cs=tinysrgb&w=1200', count: 12 },
  { name: 'Vintage Thrift', description: 'One-of-a-kind pieces, handpicked and uniquely faded.', image: 'https://images.pexels.com/photos/1311588/pexels-photo-1311588.jpeg?auto=compress&cs=tinysrgb&w=1200', count: 8 },
  { name: 'Street Utility', description: 'Functional cargo and utility pieces built for the city.', image: 'https://images.pexels.com/photos/28468584/pexels-photo-28468584.jpeg?auto=compress&cs=tinysrgb&w=1200', count: 6 },
  { name: 'Summer Drops', description: 'Lightweight tees and accessories for the season.', image: 'https://images.pexels.com/photos/18794647/pexels-photo-18794647.jpeg?auto=compress&cs=tinysrgb&w=1200', count: 10 },
];
