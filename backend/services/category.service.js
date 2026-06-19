const slugify = require('slugify');
const { Category, Product } = require('../models');
const { getPagination, getPagingData } = require('../utils/pagination');

class CategoryService {
  static async getAll(query) {
    const where = {};
    if (query.status) where.status = query.status;

    const sortCategories = (list) => {
      if (!list || !Array.isArray(list)) return list;
      return [...list].sort((a, b) => {
        const nameA = (a.name || '').toLowerCase();
        const nameB = (b.name || '').toLowerCase();
        if (nameA === 'other') return 1;
        if (nameB === 'other') return -1;
        return nameA.localeCompare(nameB);
      });
    };

    // Add product count if requested
    if (query.withCount || query.withCount === 'true') {
      const result = await Category.findAll({
        where,
        attributes: {
          include: [
            [require('sequelize').fn('COUNT', require('sequelize').col('products.id')), 'product_count']
          ]
        },
        include: [{
          model: Product,
          as: 'products',
          attributes: [],
          where: { status: 'active' },
          required: false
        }],
        group: ['Category.id'],
        order: [['name', 'ASC']]
      });
      return sortCategories(result);
    }

    const categories = await Category.findAll({
      where,
      order: [['name', 'ASC']]
    });

    return sortCategories(categories);
  }

  static async getBySlug(slug) {
    const category = await Category.findOne({
      where: { slug },
      include: [{
        model: Product,
        as: 'products',
        where: { status: 'active' },
        required: false
      }]
    });

    if (!category) {
      const error = new Error('Category not found');
      error.statusCode = 404;
      throw error;
    }

    return category;
  }

  static async create(data) {
    const slug = slugify(data.name, { lower: true, strict: true });

    const existing = await Category.findOne({ where: { slug } });
    if (existing) {
      const error = new Error('Category with this name already exists');
      error.statusCode = 409;
      throw error;
    }

    return Category.create({
      name: data.name,
      slug,
      description: data.description,
      image: data.image,
      status: data.status || 'active'
    });
  }

  static async update(id, data) {
    const category = await Category.findByPk(id);
    if (!category) {
      const error = new Error('Category not found');
      error.statusCode = 404;
      throw error;
    }

    const updateData = { ...data };
    if (data.name) {
      updateData.slug = slugify(data.name, { lower: true, strict: true });
    }

    await category.update(updateData);
    return category;
  }

  static async delete(id) {
    const category = await Category.findByPk(id);
    if (!category) {
      const error = new Error('Category not found');
      error.statusCode = 404;
      throw error;
    }

    const productCount = await Product.count({ where: { category_id: id } });
    if (productCount > 0) {
      const error = new Error('Cannot delete category with existing products');
      error.statusCode = 400;
      throw error;
    }

    await category.destroy();
    return true;
  }
}

module.exports = CategoryService;
