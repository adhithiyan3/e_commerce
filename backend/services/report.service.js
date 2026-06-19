const { Op, fn, col } = require('sequelize');
const { Order, OrderItem, Product, Category } = require('../models');

class ReportService {
  static async getSalesReport(query) {
    const where = { status: { [Op.ne]: 'cancelled' } };
    const dateFilter = {};
    if (query.start_date) dateFilter[Op.gte] = new Date(query.start_date);
    if (query.end_date) dateFilter[Op.lte] = new Date(query.end_date + 'T23:59:59');

    if (query.start_date || query.end_date) {
      where.created_at = dateFilter;
    }

    const sales = await Order.findAll({
      attributes: [
        [fn('DATE', col('created_at')), 'date'],
        [fn('COUNT', col('id')), 'total_orders'],
        [fn('SUM', col('total_amount')), 'total_revenue']
      ],
      where, 
      group: [fn('DATE', col('created_at'))],
      order: [[fn('DATE', col('created_at')), 'DESC']], 
      raw: true
    });

    const summary = {
      total_orders: sales.reduce((s, r) => s + parseInt(r.total_orders || 0), 0),
      total_revenue: sales.reduce((s, r) => s + parseFloat(r.total_revenue || 0), 0)
    };

    return { sales, summary };
  }

  static async getRevenueReport(query) {
    const where = { status: { [Op.ne]: 'cancelled' } };
    const dateFilter = {};
    if (query.start_date) dateFilter[Op.gte] = new Date(query.start_date);
    if (query.end_date) dateFilter[Op.lte] = new Date(query.end_date + 'T23:59:59');

    if (query.start_date || query.end_date) {
      where.created_at = dateFilter;
    }

    const byPaymentMethod = await Order.findAll({
      attributes: ['payment_method', [fn('COUNT', col('id')), 'count'], [fn('SUM', col('total_amount')), 'revenue']],
      where, 
      group: ['payment_method'], 
      raw: true
    });

    const byStatus = await Order.findAll({
      attributes: ['status', [fn('COUNT', col('id')), 'count'], [fn('SUM', col('total_amount')), 'revenue']],
      where: (query.start_date || query.end_date) ? { created_at: dateFilter } : {},
      group: ['status'], 
      raw: true
    });

    return { byPaymentMethod, byStatus };
  }

  static async getTopProductsReport(limit = 20) {
    return OrderItem.findAll({
      attributes: [
        'product_id', 
        'product_name', 
        [fn('SUM', col('quantity')), 'total_sold'], 
        [fn('SUM', col('subtotal')), 'total_revenue'], 
        [fn('COUNT', col('order_id')), 'total_orders']
      ],
      group: ['product_id', 'product_name'],
      order: [[fn('SUM', col('subtotal')), 'DESC']],
      limit: parseInt(limit || 20, 10), 
      raw: true
    });
  }
}

module.exports = ReportService;
