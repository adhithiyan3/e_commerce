const DashboardService = require('../services/dashboard.service');
const ApiResponse = require('../utils/response');

class DashboardController {
  static async getStats(req, res, next) {
    try { ApiResponse.success(res, await DashboardService.getStats()); } catch (e) { next(e); }
  }
  static async getRevenueChart(req, res, next) {
    try { ApiResponse.success(res, { chart: await DashboardService.getRevenueChart() }); } catch (e) { next(e); }
  }
  static async getTopProducts(req, res, next) {
    try { ApiResponse.success(res, { products: await DashboardService.getTopProducts() }); } catch (e) { next(e); }
  }
  static async getTopCategories(req, res, next) {
    try { ApiResponse.success(res, { categories: await DashboardService.getTopCategories() }); } catch (e) { next(e); }
  }
  static async getRecentOrders(req, res, next) {
    try { ApiResponse.success(res, { orders: await DashboardService.getRecentOrders() }); } catch (e) { next(e); }
  }
  static async getInventoryAlerts(req, res, next) {
    try { ApiResponse.success(res, await DashboardService.getInventoryAlerts()); } catch (e) { next(e); }
  }
}

module.exports = DashboardController;
