const CartService = require('../services/cart.service');
const ApiResponse = require('../utils/response');

class CartController {
  static async getCart(req, res, next) {
    try {
      const cart = await CartService.getCart(req.user.id);
      ApiResponse.success(res, { cart });
    } catch (error) { next(error); }
  }

  static async addItem(req, res, next) {
    try {
      const cart = await CartService.addItem(req.user.id, req.body.product_id, req.body.quantity || 1);
      ApiResponse.success(res, { cart }, 'Item added to cart');
    } catch (error) { next(error); }
  }

  static async updateItem(req, res, next) {
    try {
      const cart = await CartService.updateItem(req.user.id, req.params.id, req.body.quantity);
      ApiResponse.success(res, { cart }, 'Cart updated');
    } catch (error) { next(error); }
  }

  static async removeItem(req, res, next) {
    try {
      const cart = await CartService.removeItem(req.user.id, req.params.id);
      ApiResponse.success(res, { cart }, 'Item removed');
    } catch (error) { next(error); }
  }

  static async clearCart(req, res, next) {
    try {
      const cart = await CartService.clearCart(req.user.id);
      ApiResponse.success(res, { cart }, 'Cart cleared');
    } catch (error) { next(error); }
  }
}

module.exports = CartController;
