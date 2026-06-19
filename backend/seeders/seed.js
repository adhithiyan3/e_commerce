require('dotenv').config();
const bcrypt = require('bcryptjs');
const { sequelize, User, Category, Product, ProductImage, Order, OrderItem } = require('../models');

const seed = async () => {
  try {
    await sequelize.authenticate();
    console.log('Connected to database');
    await sequelize.sync({ force: true });
    console.log('Tables recreated');

    // Create admin user
    const admin = await User.create({
      name: 'Admin User', email: 'admin@smartcommerce.com',
      password: 'Admin@123', role: 'admin', status: 'active'
    });
    console.log('✅ Admin user created');

    // Create customer user
    const customer = await User.create({
      name: 'John Doe', email: 'customer@test.com',
      password: 'Customer@123', role: 'customer', status: 'active',
      phone: '9876543210', address: '123 Main Street', city: 'Mumbai', state: 'Maharashtra', zip_code: '400001'
    });
    console.log('✅ Customer user created');

    // Create categories
    const categories = await Category.bulkCreate([
      { name: 'Electronics', slug: 'electronics', description: 'Latest gadgets and electronic devices', status: 'active' },
      { name: 'Clothing', slug: 'clothing', description: 'Fashion and apparel for all', status: 'active' },
      { name: 'Home & Garden', slug: 'home-garden', description: 'Everything for your home', status: 'active' },
      { name: 'Books', slug: 'books', description: 'Books for every reader', status: 'active' },
      { name: 'Sports & Outdoors', slug: 'sports-outdoors', description: 'Sports equipment and outdoor gear', status: 'active' },
      { name: 'Beauty & Health', slug: 'beauty-health', description: 'Beauty and health products', status: 'active' },
      { name: 'Other', slug: 'other', description: 'Miscellaneous items', status: 'active' }
    ]);
    console.log('✅ Categories created');

    // Create products
    const products = await Product.bulkCreate([
      { category_id: categories[0].id, name: 'Wireless Bluetooth Headphones', slug: 'wireless-bluetooth-headphones', description: 'Premium noise-cancelling wireless headphones with 30-hour battery life.', short_description: 'Premium wireless headphones', price: 2999.00, compare_price: 4999.00, sku: 'ELEC-001', stock_quantity: 50, status: 'active', featured: true },
      { category_id: categories[0].id, name: 'Smart Watch Pro', slug: 'smart-watch-pro', description: 'Feature-packed smartwatch with health monitoring and GPS.', short_description: 'Advanced smartwatch', price: 5999.00, compare_price: 7999.00, sku: 'ELEC-002', stock_quantity: 30, status: 'active', featured: true },
      { category_id: categories[0].id, name: 'USB-C Fast Charger', slug: 'usb-c-fast-charger', description: '65W USB-C fast charger compatible with laptops and phones.', short_description: '65W fast charger', price: 1499.00, compare_price: 1999.00, sku: 'ELEC-003', stock_quantity: 100, status: 'active', featured: false },
      { category_id: categories[0].id, name: 'Portable Bluetooth Speaker', slug: 'portable-bluetooth-speaker', description: 'Waterproof portable speaker with 360-degree sound.', short_description: 'Waterproof portable speaker', price: 3499.00, compare_price: 4499.00, sku: 'ELEC-004', stock_quantity: 40, status: 'active', featured: true },
      { category_id: categories[0].id, name: 'Wireless Keyboard Mouse Combo', slug: 'wireless-keyboard-mouse-combo', description: 'Ergonomic wireless keyboard and mouse set.', short_description: 'Wireless keyboard + mouse', price: 1999.00, compare_price: 2499.00, sku: 'ELEC-005', stock_quantity: 8, status: 'active', featured: false },
      { category_id: categories[1].id, name: 'Classic Cotton T-Shirt', slug: 'classic-cotton-tshirt', description: '100% organic cotton t-shirt in multiple colors.', short_description: 'Organic cotton t-shirt', price: 599.00, compare_price: 899.00, sku: 'CLO-001', stock_quantity: 200, status: 'active', featured: false },
      { category_id: categories[1].id, name: 'Slim Fit Denim Jeans', slug: 'slim-fit-denim-jeans', description: 'Premium stretch denim jeans with modern slim fit.', short_description: 'Slim fit jeans', price: 1299.00, compare_price: 1799.00, sku: 'CLO-002', stock_quantity: 80, status: 'active', featured: true },
      { category_id: categories[1].id, name: 'Casual Sneakers', slug: 'casual-sneakers', description: 'Lightweight comfortable sneakers for everyday wear.', short_description: 'Everyday sneakers', price: 1999.00, compare_price: 2999.00, sku: 'CLO-003', stock_quantity: 60, status: 'active', featured: true },
      { category_id: categories[1].id, name: 'Formal Blazer', slug: 'formal-blazer', description: 'Elegant formal blazer for business and events.', short_description: 'Formal blazer', price: 3499.00, compare_price: 4999.00, sku: 'CLO-004', stock_quantity: 25, status: 'active', featured: false },
      { category_id: categories[1].id, name: 'Running Shorts', slug: 'running-shorts', description: 'Quick-dry running shorts with zip pocket.', short_description: 'Athletic running shorts', price: 799.00, compare_price: 999.00, sku: 'CLO-005', stock_quantity: 0, status: 'active', featured: false },
      { category_id: categories[2].id, name: 'LED Desk Lamp', slug: 'led-desk-lamp', description: 'Adjustable LED desk lamp with multiple brightness levels.', short_description: 'Adjustable LED lamp', price: 1299.00, compare_price: 1599.00, sku: 'HOME-001', stock_quantity: 45, status: 'active', featured: false },
      { category_id: categories[2].id, name: 'Indoor Plant Pot Set', slug: 'indoor-plant-pot-set', description: 'Set of 3 ceramic plant pots in modern design.', short_description: 'Ceramic pot set', price: 899.00, compare_price: 1299.00, sku: 'HOME-002', stock_quantity: 35, status: 'active', featured: true },
      { category_id: categories[2].id, name: 'Kitchen Knife Set', slug: 'kitchen-knife-set', description: 'Professional 5-piece stainless steel knife set.', short_description: '5-piece knife set', price: 2499.00, compare_price: 3499.00, sku: 'HOME-003', stock_quantity: 20, status: 'active', featured: false },
      { category_id: categories[2].id, name: 'Throw Pillow Covers', slug: 'throw-pillow-covers', description: 'Set of 4 decorative cushion covers.', short_description: 'Decorative pillow covers', price: 699.00, compare_price: 999.00, sku: 'HOME-004', stock_quantity: 90, status: 'active', featured: false },
      { category_id: categories[2].id, name: 'Stainless Steel Water Bottle', slug: 'stainless-steel-water-bottle', description: 'Double-wall insulated 750ml water bottle.', short_description: 'Insulated water bottle', price: 599.00, compare_price: 799.00, sku: 'HOME-005', stock_quantity: 5, status: 'active', featured: false },
      { category_id: categories[3].id, name: 'JavaScript: The Good Parts', slug: 'javascript-the-good-parts', description: 'Classic programming book by Douglas Crockford.', short_description: 'JS programming book', price: 499.00, compare_price: 699.00, sku: 'BOOK-001', stock_quantity: 15, status: 'active', featured: false },
      { category_id: categories[3].id, name: 'Clean Code', slug: 'clean-code', description: 'A Handbook of Agile Software Craftsmanship by Robert C. Martin.', short_description: 'Software craftsmanship', price: 599.00, compare_price: 899.00, sku: 'BOOK-002', stock_quantity: 20, status: 'active', featured: true },
      { category_id: categories[3].id, name: 'The Pragmatic Programmer', slug: 'the-pragmatic-programmer', description: 'Your Journey to Mastery by David Thomas and Andrew Hunt.', short_description: 'Software development', price: 699.00, compare_price: 999.00, sku: 'BOOK-003', stock_quantity: 18, status: 'active', featured: false },
      { category_id: categories[3].id, name: 'Atomic Habits', slug: 'atomic-habits', description: 'An Easy & Proven Way to Build Good Habits by James Clear.', short_description: 'Self-improvement book', price: 399.00, compare_price: 599.00, sku: 'BOOK-004', stock_quantity: 50, status: 'active', featured: true },
      { category_id: categories[3].id, name: 'Sapiens', slug: 'sapiens', description: 'A Brief History of Humankind by Yuval Noah Harari.', short_description: 'History book', price: 449.00, compare_price: 699.00, sku: 'BOOK-005', stock_quantity: 30, status: 'active', featured: false },
      { category_id: categories[4].id, name: 'Yoga Mat Premium', slug: 'yoga-mat-premium', description: 'Non-slip 6mm yoga mat with carrying strap.', short_description: 'Non-slip yoga mat', price: 999.00, compare_price: 1499.00, sku: 'SPO-001', stock_quantity: 40, status: 'active', featured: false },
      { category_id: categories[4].id, name: 'Resistance Bands Set', slug: 'resistance-bands-set', description: 'Set of 5 resistance bands with different strength levels.', short_description: '5-band fitness set', price: 699.00, compare_price: 999.00, sku: 'SPO-002', stock_quantity: 60, status: 'active', featured: true },
      { category_id: categories[4].id, name: 'Cycling Helmet', slug: 'cycling-helmet', description: 'Lightweight ventilated cycling helmet with adjustable fit.', short_description: 'Cycling safety helmet', price: 1499.00, compare_price: 1999.00, sku: 'SPO-003', stock_quantity: 3, status: 'active', featured: false },
      { category_id: categories[4].id, name: 'Football Size 5', slug: 'football-size-5', description: 'Official size 5 match football.', short_description: 'Match football', price: 799.00, compare_price: 1199.00, sku: 'SPO-004', stock_quantity: 25, status: 'active', featured: false },
      { category_id: categories[4].id, name: 'Skipping Rope', slug: 'skipping-rope', description: 'Adjustable speed skipping rope with ball bearings.', short_description: 'Speed jump rope', price: 399.00, compare_price: 599.00, sku: 'SPO-005', stock_quantity: 70, status: 'active', featured: false },
      { category_id: categories[5].id, name: 'Face Serum Vitamin C', slug: 'face-serum-vitamin-c', description: '30ml Vitamin C brightening face serum.', short_description: 'Vitamin C serum', price: 899.00, compare_price: 1299.00, sku: 'BEA-001', stock_quantity: 55, status: 'active', featured: true },
      { category_id: categories[5].id, name: 'Organic Shampoo', slug: 'organic-shampoo', description: 'Sulfate-free organic shampoo for all hair types.', short_description: 'Organic shampoo', price: 499.00, compare_price: 699.00, sku: 'BEA-002', stock_quantity: 80, status: 'active', featured: false },
      { category_id: categories[5].id, name: 'Sunscreen SPF 50', slug: 'sunscreen-spf-50', description: 'Lightweight non-greasy sunscreen with SPF 50 PA+++.', short_description: 'SPF 50 sunscreen', price: 599.00, compare_price: 799.00, sku: 'BEA-003', stock_quantity: 45, status: 'active', featured: false },
      { category_id: categories[5].id, name: 'Essential Oils Kit', slug: 'essential-oils-kit', description: 'Set of 6 pure essential oils for aromatherapy.', short_description: '6-oil aromatherapy kit', price: 1299.00, compare_price: 1799.00, sku: 'BEA-004', stock_quantity: 30, status: 'active', featured: true },
      { category_id: categories[5].id, name: 'Moisturizing Body Lotion', slug: 'moisturizing-body-lotion', description: '500ml body lotion with shea butter and vitamin E.', short_description: 'Shea butter body lotion', price: 399.00, compare_price: 599.00, sku: 'BEA-005', stock_quantity: 0, status: 'active', featured: false }
    ]);
    console.log('✅ 30 Products created');

    // Create product images (using placeholder URLs)
    const imageData = products.map(p => ({
      product_id: p.id,
      image_url: `https://placehold.co/600x600/2563eb/white?text=${encodeURIComponent(p.name.split(' ').slice(0, 2).join('+'))}`,
      is_primary: true, sort_order: 0
    }));
    await ProductImage.bulkCreate(imageData);
    console.log('✅ Product images created');

    // Create sample orders
    const order1 = await Order.create({
      user_id: customer.id, order_number: 'SCH-ORD-001', total_amount: 8997.00,
      shipping_address: '123 Main Street', shipping_city: 'Mumbai', shipping_state: 'Maharashtra', shipping_zip: '400001',
      status: 'delivered', payment_method: 'cod', payment_status: 'paid'
    });
    await OrderItem.bulkCreate([
      { order_id: order1.id, product_id: products[0].id, product_name: products[0].name, product_price: products[0].price, quantity: 1, subtotal: 2999.00 },
      { order_id: order1.id, product_id: products[1].id, product_name: products[1].name, product_price: products[1].price, quantity: 1, subtotal: 5999.00 }
    ]);

    const order2 = await Order.create({
      user_id: customer.id, order_number: 'SCH-ORD-002', total_amount: 1898.00,
      shipping_address: '123 Main Street', shipping_city: 'Mumbai', shipping_state: 'Maharashtra', shipping_zip: '400001',
      status: 'shipped', payment_method: 'upi', payment_status: 'paid'
    });
    await OrderItem.bulkCreate([
      { order_id: order2.id, product_id: products[6].id, product_name: products[6].name, product_price: products[6].price, quantity: 1, subtotal: 1299.00 },
      { order_id: order2.id, product_id: products[5].id, product_name: products[5].name, product_price: products[5].price, quantity: 1, subtotal: 599.00 }
    ]);

    const order3 = await Order.create({
      user_id: customer.id, order_number: 'SCH-ORD-003', total_amount: 2498.00,
      shipping_address: '123 Main Street', shipping_city: 'Mumbai', shipping_state: 'Maharashtra', shipping_zip: '400001',
      status: 'processing', payment_method: 'card', payment_status: 'paid'
    });
    await OrderItem.bulkCreate([
      { order_id: order3.id, product_id: products[11].id, product_name: products[11].name, product_price: products[11].price, quantity: 1, subtotal: 899.00 },
      { order_id: order3.id, product_id: products[2].id, product_name: products[2].name, product_price: products[2].price, quantity: 1, subtotal: 1499.00 }
    ]);

    const order4 = await Order.create({
      user_id: customer.id, order_number: 'SCH-ORD-004', total_amount: 998.00,
      shipping_address: '123 Main Street', shipping_city: 'Mumbai', shipping_state: 'Maharashtra', shipping_zip: '400001',
      status: 'pending', payment_method: 'cod', payment_status: 'pending'
    });
    await OrderItem.bulkCreate([
      { order_id: order4.id, product_id: products[18].id, product_name: products[18].name, product_price: products[18].price, quantity: 1, subtotal: 399.00 },
      { order_id: order4.id, product_id: products[5].id, product_name: products[5].name, product_price: products[5].price, quantity: 1, subtotal: 599.00 }
    ]);

    const order5 = await Order.create({
      user_id: customer.id, order_number: 'SCH-ORD-005', total_amount: 4498.00,
      shipping_address: '123 Main Street', shipping_city: 'Mumbai', shipping_state: 'Maharashtra', shipping_zip: '400001',
      status: 'processing', payment_method: 'upi', payment_status: 'paid'
    });
    await OrderItem.bulkCreate([
      { order_id: order5.id, product_id: products[7].id, product_name: products[7].name, product_price: products[7].price, quantity: 1, subtotal: 1999.00 },
      { order_id: order5.id, product_id: products[12].id, product_name: products[12].name, product_price: products[12].price, quantity: 1, subtotal: 2499.00 }
    ]);

    console.log('✅ 5 Sample orders created');
    console.log('\n🎉 Database seeded successfully!');
    console.log('\n📋 Login Credentials:');
    console.log('   Admin: admin@smartcommerce.com / Admin@123');
    console.log('   Customer: customer@test.com / Customer@123');

    process.exit(0);
  } catch (error) {
    console.error('❌ Seed error:', error);
    process.exit(1);
  }
};

seed();
