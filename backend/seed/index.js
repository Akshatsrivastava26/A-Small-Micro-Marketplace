require('dotenv').config();
const mongoose = require('mongoose');
const User = require('../models/User');
const Product = require('../models/Product');

/**
 * Seed data
 */
const users = [
  {
    name: 'John Doe',
    email: 'john@example.com',
    password: 'password123',
  },
  {
    name: 'Jane Smith',
    email: 'jane@example.com',
    password: 'password123',
  },
];

const products = [
  {
    title: 'Wireless Bluetooth Headphones',
    price: 79.99,
    description:
      'Premium noise-cancelling headphones with 30-hour battery life. Crystal clear audio quality and comfortable over-ear design.',
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500',
  },
  {
    title: 'Smart Watch Series 5',
    price: 399.99,
    description:
      'Advanced fitness tracking, heart rate monitoring, and GPS. Water-resistant with always-on display.',
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500',
  },
  {
    title: 'Laptop Backpack',
    price: 49.99,
    description:
      'Durable water-resistant backpack with multiple compartments. Fits laptops up to 15.6 inches.',
    image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500',
  },
  {
    title: 'Mechanical Gaming Keyboard',
    price: 129.99,
    description:
      'RGB backlit mechanical keyboard with blue switches. Programmable keys and aluminum frame.',
    image: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=500',
  },
  {
    title: 'Portable Power Bank 20000mAh',
    price: 34.99,
    description:
      'High-capacity power bank with fast charging. Charges multiple devices simultaneously.',
    image: 'https://images.unsplash.com/photo-1609091839311-d5365f9ff1c5?w=500',
  },
  {
    title: 'Wireless Mouse',
    price: 24.99,
    description:
      'Ergonomic wireless mouse with precision tracking. Long battery life and silent clicks.',
    image: 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=500',
  },
  {
    title: 'USB-C Hub Adapter',
    price: 39.99,
    description:
      '7-in-1 USB-C hub with HDMI, USB 3.0, SD card reader, and PD charging. Aluminum construction.',
    image: 'https://images.unsplash.com/photo-1625948515291-69613efd103f?w=500',
  },
  {
    title: 'Wireless Charging Pad',
    price: 29.99,
    description:
      'Fast wireless charger compatible with all Qi-enabled devices. LED indicator and overcharge protection.',
    image: 'https://images.unsplash.com/photo-1591290619762-5a2c2c2a0c85?w=500',
  },
  {
    title: 'Webcam HD 1080p',
    price: 69.99,
    description:
      'Full HD webcam with built-in microphone. Auto-focus and low-light correction for professional video calls.',
    image: 'https://images.unsplash.com/photo-1585399000684-d2f72660f092?w=500',
  },
  {
    title: 'External SSD 1TB',
    price: 119.99,
    description:
      'Ultra-fast portable SSD with USB 3.2 Gen 2. Shock-resistant and compact design.',
    image: 'https://images.unsplash.com/photo-1597872200969-2b65d56bd16b?w=500',
  },
];

/**
 * Seed database
 */
const seedDB = async () => {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('✅ MongoDB Connected');

    // Clear existing data
    await User.deleteMany({});
    await Product.deleteMany({});
    console.log('🗑️  Cleared existing data');

    // Insert users
    const createdUsers = await User.insertMany(users);
    console.log(`✅ ${createdUsers.length} users created`);

    // Insert products
    const createdProducts = await Product.insertMany(products);
    console.log(`✅ ${createdProducts.length} products created`);

    console.log('\n📝 Demo Credentials:');
    console.log('User 1 - Email: john@example.com | Password: password123');
    console.log('User 2 - Email: jane@example.com | Password: password123');

    console.log('\n✅ Database seeded successfully!');
    process.exit(0);
  } catch (error) {
    console.error(`❌ Error: ${error.message}`);
    process.exit(1);
  }
};

seedDB();
