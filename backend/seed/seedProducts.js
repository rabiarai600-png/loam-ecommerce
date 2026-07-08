// Run with:  npm run seed          (adds sample products)
//            npm run seed:destroy  (removes all products)
const dotenv = require('dotenv');
dotenv.config({ path: require('path').join(__dirname, '..', '.env') });
const connectDB = require('../config/db');
const Product = require('../models/Product');

const products = [
  {
    name: 'Nimbus Wireless Headphones',
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600',
    description: 'Over-ear wireless headphones with active noise cancellation and 30-hour battery life.',
    category: 'Electronics',
    price: 89.99,
    countInStock: 15,
    rating: 4.5,
    numReviews: 12,
  },
  {
    name: 'Terra Ceramic Mug Set',
    image: 'https://images.unsplash.com/photo-1517256064527-09c73fc73e38?w=600',
    description: 'Set of two hand-glazed ceramic mugs, 350ml each, dishwasher and microwave safe.',
    category: 'Home',
    price: 24.5,
    countInStock: 30,
    rating: 4.8,
    numReviews: 27,
  },
  {
    name: 'Atlas Canvas Backpack',
    image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600',
    description: 'Water-resistant canvas backpack with a padded 15" laptop sleeve and leather trim.',
    category: 'Accessories',
    price: 54.0,
    countInStock: 20,
    rating: 4.3,
    numReviews: 8,
  },
  {
    name: 'Lumen Desk Lamp',
    image: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=600',
    description: 'Adjustable LED desk lamp with three brightness levels and a USB charging port.',
    category: 'Home',
    price: 32.99,
    countInStock: 18,
    rating: 4.6,
    numReviews: 15,
  },
  {
    name: 'Pulse Fitness Tracker',
    image: 'https://images.unsplash.com/photo-1576243345690-4e4b79b63288?w=600&auto=format&fit=crop&q=80',
    description: 'Waterproof fitness band with heart-rate monitoring, sleep tracking, and a 10-day battery.',
    category: 'Electronics',
    price: 45.0,
    countInStock: 25,
    rating: 4.1,
    numReviews: 19,
  },
  {
    name: 'Fable Hardcover Notebook',
    image: 'https://images.unsplash.com/photo-1544816155-12df9643f363?w=600',
    description: 'A5 dotted hardcover notebook, 160 pages of thick, bleed-resistant paper.',
    category: 'Stationery',
    price: 12.99,
    countInStock: 40,
    rating: 4.7,
    numReviews: 22,
  },
  {
    name: 'Summit Stainless Bottle',
    image: 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=600&auto=format&fit=crop&q=80',
    description: 'Double-wall insulated bottle that keeps drinks cold for 24 hours or hot for 12 hours.',
    category: 'Accessories',
    price: 19.99,
    countInStock: 34,
    rating: 4.6,
    numReviews: 31,
  },
  {
    name: 'Aura Smart Speaker',
    image: 'https://images.unsplash.com/photo-1545454675-3531b543be5d?w=600&auto=format&fit=crop&q=80',
    description: 'Compact smart speaker with rich 360-degree sound and hands-free voice controls.',
    category: 'Electronics',
    price: 69.99,
    countInStock: 14,
    rating: 4.4,
    numReviews: 18,
  },
  {
    name: 'Hearth Cotton Throw',
    image: 'https://images.unsplash.com/photo-1583847268964-b28dc8f51f92?w=600&auto=format&fit=crop&q=80',
    description: 'Soft woven cotton throw blanket with a textured finish for sofas and reading chairs.',
    category: 'Home',
    price: 39.5,
    countInStock: 22,
    rating: 4.7,
    numReviews: 16,
  },
  {
    name: 'Focus Mechanical Keyboard',
    image: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=600&auto=format&fit=crop&q=80',
    description: 'Low-profile mechanical keyboard with tactile switches and white backlighting.',
    category: 'Electronics',
    price: 74.99,
    countInStock: 11,
    rating: 4.5,
    numReviews: 24,
  },
  {
    name: 'Breeze Linen Tote',
    image: 'https://images.unsplash.com/photo-1590874103328-eac38a683ce7?w=600&auto=format&fit=crop&q=80',
    description: 'Roomy everyday tote with reinforced handles, inner pockets, and a washable lining.',
    category: 'Accessories',
    price: 28.0,
    countInStock: 27,
    rating: 4.2,
    numReviews: 11,
  },
  {
    name: 'Arc Minimal Pen Set',
    image: 'https://images.unsplash.com/photo-1583485088034-697b5bc54ccd?w=600&auto=format&fit=crop&q=80',
    description: 'Three smooth-writing gel pens with matte barrels and refillable black ink cartridges.',
    category: 'Stationery',
    price: 9.99,
    countInStock: 50,
    rating: 4.3,
    numReviews: 14,
  },
];

const seed = async () => {
  try {
    await connectDB();

    if (process.argv.includes('-d')) {
      await Product.deleteMany();
      console.log('Products destroyed');
      process.exit();
    }

    await Product.deleteMany();
    await Product.insertMany(products);
    console.log('Sample products imported');
    process.exit();
  } catch (error) {
    console.error(`Seed error: ${error.message}`);
    process.exit(1);
  }
};

seed();
