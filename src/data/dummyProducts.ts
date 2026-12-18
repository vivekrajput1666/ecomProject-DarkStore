export interface DummyProduct {
  id: number;
  name: string;
  description: string;
  price: number;
  originalPrice?: number;
  stock: number;
  category: string;
  image: string;
  rating: number;
  reviewCount: number;
  badge?: "New" | "Sale" | "Limited" | "Bestseller";
}

export const dummyProducts: DummyProduct[] = [
  {
    id: 9001,
    name: "Midnight Chronograph",
    description: "A precision-inspired statement watch with a brushed black finish.",
    price: 8999,
    originalPrice: 10999,
    stock: 12,
    category: "Accessories",
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=900&q=85",
    rating: 5,
    reviewCount: 128,
    badge: "Bestseller",
  },
  {
    id: 9002,
    name: "Noir Leather Jacket",
    description: "Premium leather silhouette with a clean, tailored cut.",
    price: 7499,
    originalPrice: 8999,
    stock: 8,
    category: "Fashion",
    image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=900&q=85",
    rating: 5,
    reviewCount: 96,
    badge: "Limited",
  },
  {
    id: 9003,
    name: "Obsidian Headphones",
    description: "Immersive wireless audio in a sculpted matte-black design.",
    price: 12999,
    originalPrice: 14999,
    stock: 15,
    category: "Electronics",
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=900&q=85",
    rating: 4,
    reviewCount: 211,
    badge: "New",
  },
  {
    id: 9004,
    name: "Eclipse Sunglasses",
    description: "Dark acetate frames with precision tinted lenses.",
    price: 3499,
    originalPrice: 4299,
    stock: 20,
    category: "Accessories",
    image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=900&q=85",
    rating: 4,
    reviewCount: 74,
    badge: "Sale",
  },
  {
    id: 9005,
    name: "Onyx Everyday Sneaker",
    description: "Minimal low-profile sneakers crafted for all-day comfort.",
    price: 4999,
    stock: 18,
    category: "Fashion",
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=900&q=85",
    rating: 5,
    reviewCount: 152,
    badge: "New",
  },
  {
    id: 9006,
    name: "Graphite Travel Case",
    description: "A refined carry case with structured protection and clean hardware.",
    price: 2799,
    originalPrice: 3299,
    stock: 25,
    category: "Lifestyle",
    image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=900&q=85",
    rating: 4,
    reviewCount: 63,
    badge: "Sale",
  },
];
