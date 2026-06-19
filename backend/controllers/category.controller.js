const CategoryService = require('../services/category.service');
const ApiResponse = require('../utils/response');

class CategoryController {
  static async getAll(req, res, next) {
    try {
      const categories = await CategoryService.getAll(req.query);
      ApiResponse.success(res, { categories });
    } catch (error) { next(error); }
  }

  static async getBySlug(req, res, next) {
    try {
      const category = await CategoryService.getBySlug(req.params.slug);
      ApiResponse.success(res, { category });
    } catch (error) { next(error); }
  }

  static async create(req, res, next) {
    try {
      const category = await CategoryService.create(req.body);
      ApiResponse.created(res, { category }, 'Category created');
    } catch (error) { next(error); }
  }

  static async update(req, res, next) {
    try {
      const category = await CategoryService.update(req.params.id, req.body);
      ApiResponse.success(res, { category }, 'Category updated');
    } catch (error) { next(error); }
  }

  static async delete(req, res, next) {
    try {
      await CategoryService.delete(req.params.id);
      ApiResponse.success(res, null, 'Category deleted');
    } catch (error) { next(error); }
  }
}

module.exports = CategoryController;
