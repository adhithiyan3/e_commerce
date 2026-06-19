const { Op } = require('sequelize');
const slugify = require('slugify');
const { Product, Category, ProductImage, ProductView, OrderItem, sequelize } = require('../models');
const { getPagination, getPagingData } = require('../utils/pagination');

class ProductService {
  static async getAll(query) {
    const { page, limit, offset } = getPagination(query);
    const where = {};

    // Search
    if (query.search) {
      where[Op.or] = [
        { name: { [Op.like]: `%${query.search}%` } },
        { description: { [Op.like]: `%${query.search}%` } },
        { short_description: { [Op.like]: `%${query.search}%` } },
        { sku: { [Op.like]: `%${query.search}%` } },
        { '$category.name$': { [Op.like]: `%${query.search}%` } }
      ];
    }

    // Category filter
    if (query.category_id) {
      where.category_id = query.category_id;
    }

    // Status filter (admin can see all, public only active)
    if (query.status) {
      where.status = query.status;
    } else if (!query.isAdmin) {
      where.status = 'active';
    }

    // Price range
    if (query.min_price || query.max_price) {
      where.price = {};
      if (query.min_price) where.price[Op.gte] = parseFloat(query.min_price);
      if (query.max_price) where.price[Op.lte] = parseFloat(query.max_price);
    }

    // Featured
    if (query.featured === 'true') {
      where.featured = true;
    }

    // Rating Filter
    if (query.rating) {
      const minRating = parseFloat(query.rating);
      if (!isNaN(minRating)) {
        where[Op.and] = where[Op.and] || [];
        where[Op.and].push(
          sequelize.literal(`(
            SELECT COALESCE(AVG(rating), 0)
            FROM reviews
            WHERE reviews.product_id = Product.id
          ) >= ${minRating}`)
        );
      }
    }

    // New Arrivals filter (created in the last 30 days)
    if (query.new_arrivals === 'true' || query.new_arrivals === true) {
      const dateLimit = new Date();
      dateLimit.setDate(dateLimit.getDate() - 30);
      where.created_at = {
        [Op.gte]: dateLimit
      };
    }

    // Sort
    let order = [['created_at', 'DESC']];
    if (query.sort) {
      switch (query.sort) {
        case 'price_asc': order = [['price', 'ASC']]; break;
        case 'price_desc': order = [['price', 'DESC']]; break;
        case 'name_asc': order = [['name', 'ASC']]; break;
        case 'name_desc': order = [['name', 'DESC']]; break;
        case 'newest': order = [['created_at', 'DESC']]; break;
        case 'oldest': order = [['created_at', 'ASC']]; break;
        case 'top_selling': order = [[sequelize.literal('total_sold'), 'DESC']]; break;
        case 'rating_desc': order = [[sequelize.literal('avg_rating'), 'DESC']]; break;
      }
    }

    if (query.top_selling === 'true' || query.top_selling === true) {
      order = [[sequelize.literal('total_sold'), 'DESC'], ...order];
    }

    const data = await Product.findAndCountAll({
      where,
      limit,
      offset,
      order,
      subQuery: false,
      attributes: {
        include: [
          [
            sequelize.literal(`(
              SELECT COALESCE(AVG(rating), 0)
              FROM reviews
              WHERE reviews.product_id = Product.id
            )`),
            'avg_rating'
          ],
          [
            sequelize.literal(`(
              SELECT COUNT(*)
              FROM reviews
              WHERE reviews.product_id = Product.id
            )`),
            'total_reviews'
          ],
          [
            sequelize.literal(`(
              SELECT COALESCE(SUM(quantity), 0)
              FROM order_items
              JOIN orders ON orders.id = order_items.order_id
              WHERE order_items.product_id = Product.id
              AND orders.status = 'delivered'
            )`),
            'total_sold'
          ]
        ]
      },
      include: [
        { model: Category, as: 'category', attributes: ['id', 'name', 'slug'] },
        { model: ProductImage, as: 'images', attributes: ['id', 'image_url', 'is_primary', 'sort_order'] }
      ],
      distinct: true
    });

    return getPagingData(data, page, limit);
  }

  static async getBySlug(slug, userId = null, ipAddress = null) {
    const product = await Product.findOne({
      where: { slug },
      attributes: {
        include: [
          [
            sequelize.literal(`(
              SELECT COALESCE(AVG(rating), 0)
              FROM reviews
              WHERE reviews.product_id = Product.id
            )`),
            'avg_rating'
          ],
          [
            sequelize.literal(`(
              SELECT COUNT(*)
              FROM reviews
              WHERE reviews.product_id = Product.id
            )`),
            'total_reviews'
          ]
        ]
      },
      include: [
        { model: Category, as: 'category' },
        { model: ProductImage, as: 'images', order: [['sort_order', 'ASC']] }
      ]
    });

    if (!product) {
      const error = new Error('Product not found');
      error.statusCode = 404;
      throw error;
    }

    // Track product view
    await ProductView.create({
      product_id: product.id,
      user_id: userId,
      ip_address: ipAddress
    });

    return product;
  }

  static async getRecommendations(productId, limit = 8) {
    const product = await Product.findByPk(productId);
    if (!product) {
      const error = new Error('Product not found');
      error.statusCode = 404;
      throw error;
    }

    // Get products from the same category
    const recommendations = await Product.findAll({
      where: {
        category_id: product.category_id,
        id: { [Op.ne]: productId },
        status: 'active'
      },
      limit,
      order: [['featured', 'DESC'], ['created_at', 'DESC']],
      include: [
        { model: ProductImage, as: 'images', where: { is_primary: true }, required: false }
      ]
    });

    // Get "People Also Bought" - products bought by users who bought this product
    const alsoBoght = await Product.findAll({
      where: {
        id: { [Op.ne]: productId },
        status: 'active'
      },
      include: [{
        model: OrderItem,
        as: 'orderItems',
        attributes: [],
        required: true,
        include: [{
          model: require('../models').Order,
          as: 'order',
          attributes: [],
          where: {
            user_id: {
              [Op.in]: require('sequelize').literal(
                `(SELECT DISTINCT o.user_id FROM orders o 
                  JOIN order_items oi ON o.id = oi.order_id 
                  WHERE oi.product_id = ${productId})`
              )
            }
          }
        }]
      }, {
        model: ProductImage, as: 'images', where: { is_primary: true }, required: false
      }],
      limit: 4,
      distinct: true
    });

    return { recommendations, alsoBought: alsoBoght };
  }

  static async create(data) {
    const slug = slugify(data.name, { lower: true, strict: true }) + '-' + Date.now();

    const product = await Product.create({
      ...data,
      slug
    });

    return product;
  }

  static async update(id, data) {
    const product = await Product.findByPk(id);
    if (!product) {
      const error = new Error('Product not found');
      error.statusCode = 404;
      throw error;
    }

    if (data.name && data.name !== product.name) {
      data.slug = slugify(data.name, { lower: true, strict: true }) + '-' + Date.now();
    }

    await product.update(data);

    // Reload with associations
    return Product.findByPk(id, {
      include: [
        { model: Category, as: 'category' },
        { model: ProductImage, as: 'images' }
      ]
    });
  }

  static async delete(id) {
    const product = await Product.findByPk(id);
    if (!product) {
      const error = new Error('Product not found');
      error.statusCode = 404;
      throw error;
    }

    await product.destroy();
    return true;
  }

  static async addImages(productId, files) {
    const product = await Product.findByPk(productId);
    if (!product) {
      const error = new Error('Product not found');
      error.statusCode = 404;
      throw error;
    }

    const existingImages = await ProductImage.count({ where: { product_id: productId } });

    const images = files.map((file, index) => ({
      product_id: productId,
      image_url: `/uploads/products/${file.filename}`,
      is_primary: existingImages === 0 && index === 0,
      sort_order: existingImages + index
    }));

    return ProductImage.bulkCreate(images);
  }

  static async deleteImage(imageId) {
    const image = await ProductImage.findByPk(imageId);
    if (!image) {
      const error = new Error('Image not found');
      error.statusCode = 404;
      throw error;
    }

    await image.destroy();
    return true;
  }

  static async setPrimaryImage(imageId) {
    const image = await ProductImage.findByPk(imageId);
    if (!image) {
      const error = new Error('Image not found');
      error.statusCode = 404;
      throw error;
    }

    // Set all other images for this product to not primary
    await ProductImage.update(
      { is_primary: false },
      { where: { product_id: image.product_id } }
    );

    // Set this image to primary
    image.is_primary = true;
    await image.save();

    return image;
  }

  static async getReviews(productId) {
    const { Review, User, Order, OrderItem } = require('../models');
    const reviews = await Review.findAll({
      where: { product_id: productId },
      include: [
        { model: User, as: 'user', attributes: ['id', 'name'] }
      ],
      order: [['created_at', 'DESC']]
    });

    // Find all users who have a delivered order for this product
    const deliveredOrders = await Order.findAll({
      where: { status: 'delivered' },
      include: [{
        model: OrderItem,
        as: 'items',
        where: { product_id: productId }
      }],
      attributes: ['user_id']
    });

    const verifiedUserIds = new Set(deliveredOrders.map(o => o.user_id));

    return reviews.map(review => {
      const reviewJson = review.toJSON();
      reviewJson.is_verified = verifiedUserIds.has(review.user_id);
      return reviewJson;
    });
  }

  static async checkReviewEligibility(productId, userId) {
    const { Order, OrderItem, Review } = require('../models');
    // Check if user has a delivered order with this product
    const deliveredOrder = await Order.findOne({
      where: { user_id: userId, status: 'delivered' },
      include: [{
        model: OrderItem,
        as: 'items',
        where: { product_id: productId }
      }]
    });

    const hasPurchased = !!deliveredOrder;

    // Check if user has already reviewed
    const existingReview = await Review.findOne({
      where: { user_id: userId, product_id: productId }
    });

    return {
      eligible: !existingReview,
      hasPurchased,
      alreadyReviewed: !!existingReview
    };
  }

  static async createReview(productId, userId, rating, comment, files = []) {
    const { Review } = require('../models');
    
    // Check eligibility
    const eligibility = await this.checkReviewEligibility(productId, userId);
    if (!eligibility.eligible) {
      const error = new Error(
        eligibility.alreadyReviewed 
          ? 'You have already reviewed this product' 
          : 'You are not eligible to review this product'
      );
      error.statusCode = 400;
      throw error;
    }

    const images = (files || []).map(file => `/uploads/reviews/${file.filename}`);

    return Review.create({
      product_id: productId,
      user_id: userId,
      rating,
      comment,
      images
    });
  }

  static async updateReview(productId, userId, rating, comment, files = [], existingImages = []) {
    const { Review } = require('../models');
    
    const review = await Review.findOne({
      where: { product_id: productId, user_id: userId }
    });

    if (!review) {
      const error = new Error('Review not found');
      error.statusCode = 404;
      throw error;
    }

    // Process new images
    const newImages = (files || []).map(file => `/uploads/reviews/${file.filename}`);
    
    // Parse existing images
    let imagesToKeep = [];
    if (typeof existingImages === 'string') {
      try {
        imagesToKeep = JSON.parse(existingImages);
      } catch (e) {
        imagesToKeep = [];
      }
    } else if (Array.isArray(existingImages)) {
      imagesToKeep = existingImages;
    } else {
      imagesToKeep = files && files.length > 0 ? [] : review.images || [];
    }

    const finalImages = [...imagesToKeep, ...newImages];

    review.rating = rating;
    review.comment = comment;
    review.images = finalImages;

    await review.save();
    return review;
  }
}

module.exports = ProductService;
