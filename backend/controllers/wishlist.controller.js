const WishlistService = require('../services/wishlist.service');
const ApiResponse = require('../utils/response');

class WishlistController {
  static async getWishlist(req, res, next) {
    try {
      const wishlist = await WishlistService.getWishlist(req.user.id);
      ApiResponse.success(res, { wishlist });
    } catch (error) { next(error); }
  }

  static async add(req, res, next) {
    try {
      const wishlist = await WishlistService.addToWishlist(req.user.id, req.body.product_id);
      ApiResponse.success(res, { wishlist }, 'Added to wishlist');
    } catch (error) { next(error); }
  }

  static async remove(req, res, next) {
    try {
      const wishlist = await WishlistService.removeFromWishlist(req.user.id, req.params.productId);
      ApiResponse.success(res, { wishlist }, 'Removed from wishlist');
    } catch (error) { next(error); }
  }
}

module.exports = WishlistController;
