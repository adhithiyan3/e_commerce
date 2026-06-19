const ReportService = require('../services/report.service');
const ApiResponse = require('../utils/response');

class ReportController {
  static async getSalesReport(req, res, next) {
    try { ApiResponse.success(res, await ReportService.getSalesReport(req.query)); } catch (e) { next(e); }
  }
  static async getRevenueReport(req, res, next) {
    try { ApiResponse.success(res, await ReportService.getRevenueReport(req.query)); } catch (e) { next(e); }
  }
  static async getTopProductsReport(req, res, next) {
    try { ApiResponse.success(res, { products: await ReportService.getTopProductsReport(req.query.limit) }); } catch (e) { next(e); }
  }
}

module.exports = ReportController;
