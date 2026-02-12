import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Product from './models/Product.js';
import User from './models/User.js';

dotenv.config();

const products = [
  // MEN
  {
    productId: 'm1',
    name: 'Tailored Wool Blazer',
    brand: 'MAISON NOIR',
    price: 189,
    originalPrice: 249,
    discount: 24,
    category: 'men',
    subcategory: 'Blazers',
    sizes: ['S', 'M', 'L', 'XL'],
    colors: [
      { name: 'Charcoal', hex: '#36454F' },
      { name: 'Navy', hex: '#1B2A4A' },
    ],
    images: [
      'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&h=800&fit=crop',
      'https://images.unsplash.com/photo-1593030761757-71fae45fa0e7?w=600&h=800&fit=crop',
    ],
    rating: 4.7,
    reviewCount: 128,
    description: 'A masterfully tailored wool blazer that combines classic silhouettes with modern sensibility.',
    isNewArrival: true,
    isFeatured: true,
    stock: 50,
  },
  {
    productId: 'm2',
    name: 'Premium Cotton Shirt',
    brand: 'ATELIER BLANC',
    price: 79,
    originalPrice: 110,
    discount: 28,
    category: 'men',
    subcategory: 'Shirts',
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    colors: [
      { name: 'White', hex: '#FFFFFF' },
      { name: 'Sky Blue', hex: '#87CEEB' },
      { name: 'Black', hex: '#000000' },
    ],
    images: [
      'https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?w=600&h=800&fit=crop',
      'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=600&h=800&fit=crop',
    ],
    rating: 4.5,
    reviewCount: 256,
    description: 'Crafted from the finest Egyptian cotton for unparalleled comfort and elegance.',
    isBestSeller: true,
    stock: 100,
  },
  {
    productId: 'm3',
    name: 'Slim Fit Chinos',
    brand: 'URBAN EDGE',
    price: 65,
    originalPrice: 85,
    discount: 24,
    category: 'men',
    subcategory: 'Trousers',
    sizes: ['28', '30', '32', '34', '36'],
    colors: [
      { name: 'Khaki', hex: '#C3B091' },
      { name: 'Olive', hex: '#556B2F' },
      { name: 'Navy', hex: '#1B2A4A' },
    ],
    images: [
      'https://images.unsplash.com/photo-1473966968600-fa801b869a1a?w=600&h=800&fit=crop',
      'https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=600&h=800&fit=crop',
    ],
    rating: 4.3,
    reviewCount: 189,
    description: 'Modern slim-fit chinos designed for the contemporary gentleman.',
    isFeatured: true,
    stock: 75,
  },
  {
    productId: 'm4',
    name: 'Leather Bomber Jacket',
    brand: 'MAISON NOIR',
    price: 320,
    originalPrice: 420,
    discount: 24,
    category: 'men',
    subcategory: 'Jackets',
    sizes: ['S', 'M', 'L', 'XL'],
    colors: [
      { name: 'Black', hex: '#000000' },
      { name: 'Brown', hex: '#8B4513' },
    ],
    images: [
      'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=600&h=800&fit=crop',
      'https://images.unsplash.com/photo-1520975954732-35dd22299614?w=600&h=800&fit=crop',
    ],
    rating: 4.8,
    reviewCount: 95,
    description: 'Premium leather bomber jacket with hand-stitched detailing.',
    isNewArrival: true,
    isFeatured: true,
    stock: 30,
  },
  // WOMEN
  {
    productId: 'w1',
    name: 'Silk Midi Dress',
    brand: 'ELARA',
    price: 145,
    originalPrice: 195,
    discount: 26,
    category: 'women',
    subcategory: 'Dresses',
    sizes: ['XS', 'S', 'M', 'L'],
    colors: [
      { name: 'Champagne', hex: '#F7E7CE' },
      { name: 'Black', hex: '#000000' },
      { name: 'Burgundy', hex: '#800020' },
    ],
    images: [
      'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=600&h=800&fit=crop',
      'https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?w=600&h=800&fit=crop',
    ],
    rating: 4.9,
    reviewCount: 312,
    description: 'An ethereal silk midi dress that drapes beautifully for any occasion.',
    isFeatured: true,
    isBestSeller: true,
    stock: 45,
  },
  {
    productId: 'w2',
    name: 'Cashmere Sweater',
    brand: 'LUXE KNIT',
    price: 165,
    originalPrice: 220,
    discount: 25,
    category: 'women',
    subcategory: 'Knitwear',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    colors: [
      { name: 'Ivory', hex: '#FFFFF0' },
      { name: 'Camel', hex: '#C19A6B' },
      { name: 'Blush', hex: '#DE5D83' },
    ],
    images: [
      'https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=600&h=800&fit=crop',
      'https://images.unsplash.com/photo-1434389677669-e08b4cda3a89?w=600&h=800&fit=crop',
    ],
    rating: 4.6,
    reviewCount: 187,
    description: 'Luxuriously soft cashmere sweater for effortless everyday elegance.',
    stock: 60,
  },
  {
    productId: 'w3',
    name: 'High-Waist Tailored Trousers',
    brand: 'ATELIER BLANC',
    price: 95,
    originalPrice: 130,
    discount: 27,
    category: 'women',
    subcategory: 'Trousers',
    sizes: ['XS', 'S', 'M', 'L'],
    colors: [
      { name: 'Black', hex: '#000000' },
      { name: 'Cream', hex: '#FFFDD0' },
    ],
    images: [
      'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=600&h=800&fit=crop',
      'https://images.unsplash.com/photo-1509631179647-0177331693ae?w=600&h=800&fit=crop',
    ],
    rating: 4.4,
    reviewCount: 143,
    description: 'Sharply tailored high-waist trousers for a powerful, polished look.',
    isNewArrival: true,
    stock: 55,
  },
  {
    productId: 'w4',
    name: 'Oversized Linen Blazer',
    brand: 'ELARA',
    price: 175,
    originalPrice: 230,
    discount: 24,
    category: 'women',
    subcategory: 'Blazers',
    sizes: ['S', 'M', 'L'],
    colors: [
      { name: 'Sand', hex: '#C2B280' },
      { name: 'White', hex: '#FFFFFF' },
    ],
    images: [
      'https://images.unsplash.com/photo-1591369822096-ffd140ec948f?w=600&h=800&fit=crop',
      'https://images.unsplash.com/photo-1548624313-0396c75e4b1a?w=600&h=800&fit=crop',
    ],
    rating: 4.7,
    reviewCount: 98,
    description: 'A relaxed yet refined oversized linen blazer for warm-weather sophistication.',
    stock: 40,
  },
  // KIDS
  {
    productId: 'k1',
    name: 'Organic Cotton Tee',
    brand: 'PETIT LUXE',
    price: 29,
    originalPrice: 39,
    discount: 26,
    category: 'kids',
    subcategory: 'T-Shirts',
    sizes: ['3-4Y', '5-6Y', '7-8Y', '9-10Y'],
    colors: [
      { name: 'White', hex: '#FFFFFF' },
      { name: 'Soft Blue', hex: '#B0C4DE' },
      { name: 'Coral', hex: '#FF7F50' },
    ],
    images: [
      'https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?w=600&h=800&fit=crop',
      'https://images.unsplash.com/photo-1503944583220-79d8926ad5e2?w=600&h=800&fit=crop',
    ],
    rating: 4.8,
    reviewCount: 224,
    description: 'Super-soft organic cotton tee that is gentle on young skin.',
    isBestSeller: true,
    stock: 120,
  },
  {
    productId: 'k2',
    name: 'Denim Dungarees',
    brand: 'PETIT LUXE',
    price: 45,
    originalPrice: 59,
    discount: 24,
    category: 'kids',
    subcategory: 'Dungarees',
    sizes: ['3-4Y', '5-6Y', '7-8Y', '9-10Y', '11-12Y'],
    colors: [
      { name: 'Light Wash', hex: '#A4C8E1' },
      { name: 'Dark Indigo', hex: '#2E3B55' },
    ],
    images: [
      'https://images.unsplash.com/photo-1471286174890-9c112ffca5b4?w=600&h=800&fit=crop',
      'https://images.unsplash.com/photo-1543854589-fdd4d3a0c6a2?w=600&h=800&fit=crop',
    ],
    rating: 4.6,
    reviewCount: 156,
    description: 'Durable and stylish denim dungarees for playful adventures.',
    isFeatured: true,
    stock: 80,
  },
  {
    productId: 'k3',
    name: 'Cozy Hoodie',
    brand: 'MINI VOGUE',
    price: 38,
    originalPrice: 50,
    discount: 24,
    category: 'kids',
    subcategory: 'Hoodies',
    sizes: ['3-4Y', '5-6Y', '7-8Y', '9-10Y'],
    colors: [
      { name: 'Grey Marl', hex: '#9E9E9E' },
      { name: 'Dusty Pink', hex: '#D4A5A5' },
    ],
    images: [
      'https://images.unsplash.com/photo-1518831959646-742c3a14ebf7?w=600&h=800&fit=crop',
      'https://images.unsplash.com/photo-1622290291468-a28f7a7dc6a8?w=600&h=800&fit=crop',
    ],
    rating: 4.5,
    reviewCount: 189,
    description: 'A cozy, brushed-fleece hoodie perfect for chilly days.',
    stock: 90,
  },
  // ACCESSORIES
  {
    productId: 'a1',
    name: 'Leather Crossbody Bag',
    brand: 'MAISON NOIR',
    price: 125,
    originalPrice: 165,
    discount: 24,
    category: 'accessories',
    subcategory: 'Bags',
    sizes: ['One Size'],
    colors: [
      { name: 'Black', hex: '#000000' },
      { name: 'Tan', hex: '#D2B48C' },
    ],
    images: [
      'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=600&h=800&fit=crop',
      'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600&h=800&fit=crop',
    ],
    rating: 4.7,
    reviewCount: 203,
    description: 'A sleek leather crossbody crafted for modern minimalists.',
    isFeatured: true,
    stock: 35,
  },
  {
    productId: 'a2',
    name: 'Aviator Sunglasses',
    brand: 'OPTIQUE',
    price: 85,
    originalPrice: 110,
    discount: 23,
    category: 'accessories',
    subcategory: 'Eyewear',
    sizes: ['One Size'],
    colors: [
      { name: 'Gold/Green', hex: '#DAA520' },
      { name: 'Silver/Grey', hex: '#C0C0C0' },
    ],
    images: [
      'https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=600&h=800&fit=crop',
      'https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=600&h=800&fit=crop',
    ],
    rating: 4.4,
    reviewCount: 167,
    description: 'Classic aviator sunglasses with UV-protective polarized lenses.',
    stock: 65,
  },
  {
    productId: 'a3',
    name: 'Minimalist Watch',
    brand: 'CHRONOS',
    price: 199,
    originalPrice: 260,
    discount: 23,
    category: 'accessories',
    subcategory: 'Watches',
    sizes: ['One Size'],
    colors: [
      { name: 'Silver', hex: '#C0C0C0' },
      { name: 'Rose Gold', hex: '#B76E79' },
    ],
    images: [
      'https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=600&h=800&fit=crop',
      'https://images.unsplash.com/photo-1523170335258-f5ed11844a49?w=600&h=800&fit=crop',
    ],
    rating: 4.8,
    reviewCount: 89,
    description: 'A beautifully minimalist timepiece with Swiss movement.',
    isNewArrival: true,
    isFeatured: true,
    stock: 25,
  },
  {
    productId: 'a4',
    name: 'Cashmere Scarf',
    brand: 'LUXE KNIT',
    price: 75,
    originalPrice: 99,
    discount: 24,
    category: 'accessories',
    subcategory: 'Scarves',
    sizes: ['One Size'],
    colors: [
      { name: 'Grey', hex: '#808080' },
      { name: 'Camel', hex: '#C19A6B' },
      { name: 'Black', hex: '#000000' },
    ],
    images: [
      'https://images.unsplash.com/photo-1520903920243-00d872a2d1c9?w=600&h=800&fit=crop',
      'https://images.unsplash.com/photo-1601924921557-45e8c5c58b8b?w=600&h=800&fit=crop',
    ],
    rating: 4.6,
    reviewCount: 134,
    description: 'Indulgently soft cashmere scarf for year-round luxury.',
    stock: 50,
  },
];

const adminUser = {
  firstName: 'Admin',
  lastName: 'User',
  email: 'admin@velure.com',
  password: 'admin123',
  role: 'admin'
};

const testUser = {
  firstName: 'Test',
  lastName: 'User',
  email: 'test@velure.com',
  password: 'test123',
  role: 'customer'
};

const seedDatabase = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('✅ Connected to MongoDB');

    // Clear existing data
    await Product.deleteMany({});
    await User.deleteMany({});
    console.log('🗑️  Cleared existing data');

    // Insert products
    await Product.insertMany(products);
    console.log(`📦 Inserted ${products.length} products`);

    // Create users
    await User.create(adminUser);
    await User.create(testUser);
    console.log('👤 Created admin and test users');

    console.log('\n🎉 Database seeded successfully!');
    console.log('\n📋 Test Credentials:');
    console.log('   Admin: admin@velure.com / admin123');
    console.log('   User:  test@velure.com / test123');
    
    process.exit(0);
  } catch (error) {
    console.error('❌ Error seeding database:', error);
    process.exit(1);
  }
};

seedDatabase();
