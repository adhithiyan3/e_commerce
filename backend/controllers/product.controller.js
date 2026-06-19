const ProductService = require('../services/product.service');
const ApiResponse = require('../utils/response');

class ProductController {
  static async getAll(req, res, next) {
    try {
      if (req.user && req.user.role === 'admin') req.query.isAdmin = true;
      const result = await ProductService.getAll(req.query);
      ApiResponse.paginated(res, result.items, result.pagination);
    } catch (error) { next(error); }
  }

  static async getBySlug(req, res, next) {
    try {
      const userId = req.user ? req.user.id : null;
      const product = await ProductService.getBySlug(req.params.slug, userId, req.ip);
      ApiResponse.success(res, { product });
    } catch (error) { next(error); }
  }

  static async getRecommendations(req, res, next) {
    try {
      const data = await ProductService.getRecommendations(req.params.id);
      ApiResponse.success(res, data);
    } catch (error) { next(error); }
  }

  static async create(req, res, next) {
    try {
      const product = await ProductService.create(req.body);
      ApiResponse.created(res, { product }, 'Product created');
    } catch (error) { next(error); }
  }

  static async update(req, res, next) {
    try {
      const product = await ProductService.update(req.params.id, req.body);
      ApiResponse.success(res, { product }, 'Product updated');
    } catch (error) { next(error); }
  }

  static async delete(req, res, next) {
    try {
      await ProductService.delete(req.params.id);
      ApiResponse.success(res, null, 'Product deleted');
    } catch (error) { next(error); }
  }

  static async uploadImages(req, res, next) {
    try {
      if (!req.files || req.files.length === 0) {
        return ApiResponse.success(res, { images: [] }, 'No images uploaded');
      }
      const images = await ProductService.addImages(req.params.id, req.files);
      ApiResponse.created(res, { images }, 'Images uploaded');
    } catch (error) { next(error); }
  }

  static async deleteImage(req, res, next) {
    try {
      await ProductService.deleteImage(req.params.imageId);
      ApiResponse.success(res, null, 'Image deleted');
    } catch (error) { next(error); }
  }

  static async setPrimaryImage(req, res, next) {
    try {
      const image = await ProductService.setPrimaryImage(req.params.imageId);
      ApiResponse.success(res, { image }, 'Primary image updated');
    } catch (error) { next(error); }
  }

  static async getReviews(req, res, next) {
    try {
      const reviews = await ProductService.getReviews(req.params.productId);
      ApiResponse.success(res, { reviews });
    } catch (error) { next(error); }
  }

  static async checkReviewEligibility(req, res, next) {
    try {
      const eligibility = await ProductService.checkReviewEligibility(req.params.productId, req.user.id);
      ApiResponse.success(res, eligibility);
    } catch (error) { next(error); }
  }

  static async createReview(req, res, next) {
    try {
      const { rating, comment } = req.body;
      const review = await ProductService.createReview(req.params.productId, req.user.id, rating, comment, req.files);
      ApiResponse.created(res, { review }, 'Review submitted successfully');
    } catch (error) { next(error); }
  }

  static async updateReview(req, res, next) {
    try {
      const { rating, comment, existing_images } = req.body;
      const review = await ProductService.updateReview(
        req.params.productId,
        req.user.id,
        rating,
        comment,
        req.files,
        existing_images
      );
      ApiResponse.success(res, { review }, 'Review updated successfully');
    } catch (error) { next(error); }
  }
}

module.exports = ProductController;
