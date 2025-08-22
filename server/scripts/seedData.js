const dotenv = require('dotenv');
const mongoose = require('mongoose');

// Load environment variables
dotenv.config({ path: '../.env' });

const { User, Product } = require('../models');

const seedData = async () => {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('Connected to MongoDB');

    // Clear existing data
    await User.deleteMany({});
    await Product.deleteMany({});
    console.log('Cleared existing data');

    // Create admin user
    const adminUser = new User({
      name: 'Admin User',
      email: 'admin@example.com',
      password: 'admin123',
    });

    await adminUser.save();
    console.log('Created admin user');

    // Create regular user
    const regularUser = new User({
      name: 'John Doe',
      email: 'user@example.com',
      password: 'user123',
    });

    await regularUser.save();
    console.log('Created regular user');

    // Create sample products
    const products = [
      {
        name: 'iPhone 15 Pro',
        description: 'Latest iPhone with advanced features',
        price: 999.99,
        category: 'Electronics',
        brand: 'Apple',
        sku: 'IPH15PRO001',
        stock_quantity: 50,
        images: ['https://example.com/iphone15pro.jpg'],
        tags: ['smartphone', 'apple', 'premium'],
        specifications: {
          storage: '128GB',
          color: 'Space Black',
          display: '6.1 inch',
        },
        featured: true,
        created_by: adminUser._id,
        status: 1,
      },
      {
        name: 'MacBook Air M3',
        description: 'Powerful laptop with M3 chip',
        price: 1299.99,
        category: 'Electronics',
        brand: 'Apple',
        sku: 'MBA15M3001',
        stock_quantity: 25,
        images: ['https://example.com/macbookair.jpg'],
        tags: ['laptop', 'apple', 'productivity'],
        specifications: {
          processor: 'M3',
          memory: '8GB',
          storage: '256GB SSD',
        },
        featured: false,
        created_by: adminUser._id,
        status: 1,
      },
      {
        name: 'Samsung Galaxy S24',
        description: 'Android flagship smartphone',
        price: 899.99,
        category: 'Electronics',
        brand: 'Samsung',
        sku: 'SGS24001',
        stock_quantity: 30,
        images: ['https://example.com/galaxys24.jpg'],
        tags: ['smartphone', 'samsung', 'android'],
        specifications: {
          storage: '256GB',
          color: 'Phantom Black',
          display: '6.2 inch',
        },
        featured: true,
        created_by: adminUser._id,
        status: 1,
      },
    ];

    await Product.insertMany(products);
    console.log('Created sample products');

    console.log('\n=== Seed Data Summary ===');
    console.log('Admin User: admin@example.com / admin123');
    console.log('Regular User: user@example.com / user123');
    console.log('Timezone functionality removed');
    console.log('Created 3 sample products');
    console.log('========================\n');

    process.exit(0);
  } catch (error) {
    console.error('Error seeding data:', error);
    process.exit(1);
  }
};

seedData();
