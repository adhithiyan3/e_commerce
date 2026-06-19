const OrderService = require('../services/order.service');
const ApiResponse = require('../utils/response');

class OrderController {
  static async placeOrder(req, res, next) {
    try {
      const order = await OrderService.placeOrder(req.user.id, req.body);
      ApiResponse.created(res, { order }, 'Order placed successfully');
    } catch (error) { next(error); }
  }

  static async getOrders(req, res, next) {
    try {
      const isAdmin = req.user.role === 'admin';
      const result = await OrderService.getOrders(req.query, req.user.id, isAdmin);
      ApiResponse.paginated(res, result.items, result.pagination);
    } catch (error) { next(error); }
  }

  static async getOrderById(req, res, next) {
    try {
      const isAdmin = req.user.role === 'admin';
      const order = await OrderService.getOrderById(req.params.id, req.user.id, isAdmin);
      ApiResponse.success(res, { order });
    } catch (error) { next(error); }
  }

  static async updateStatus(req, res, next) {
    try {
      const order = await OrderService.updateStatus(req.params.id, req.body.status);
      ApiResponse.success(res, { order }, 'Order status updated');
    } catch (error) { next(error); }
  }
}

module.exports = OrderController;
