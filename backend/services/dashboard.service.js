const { Op, fn, col, literal } = require('sequelize');
const { Order, OrderItem, Product, User, Category, ProductView } = require('../models');

class DashboardService {
  static async getStats() {
    const totalRevenue = await Order.sum('total_amount', { where: { status: { [Op.ne]: 'cancelled' } } }) || 0;
    const totalOrders = await Order.count();
    const totalCustomers = await User.count({ where: { role: 'customer' } });
    const totalProducts = await Product.count();
    const pendingOrders = await Order.count({ where: { status: 'pending' } });

    return { totalRevenue: parseFloat(totalRevenue), totalOrders, totalCustomers, totalProducts, pendingOrders };
  }

  static async getRevenueChart() {
    const months = [];
    for (let i = 11; i >= 0; i--) {
      const date = new Date();
      date.setMonth(date.getMonth() - i);
      months.push({ year: date.getFullYear(), month: date.getMonth() + 1 });
    }

    const revenue = await Order.findAll({
      attributes: [
        [fn('YEAR', col('created_at')), 'year'],
        [fn('MONTH', col('created_at')), 'month'],
        [fn('SUM', col('total_amount')), 'revenue'],
        [fn('COUNT', col('id')), 'orders']
      ],
      where: {
        status: { [Op.ne]: 'cancelled' },
        created_at: { [Op.gte]: new Date(months[0].year, months[0].month - 1, 1) }
      },
      group: [fn('YEAR', col('created_at')), fn('MONTH', col('created_at'))],
      order: [[fn('YEAR', col('created_at')), 'ASC'], [fn('MONTH', col('created_at')), 'ASC']],
      raw: true
    });

    const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    return months.map(m => {
      const found = revenue.find(r => r.year === m.year && r.month === m.month);
      return { label: `${monthNames[m.month - 1]} ${m.year}`, revenue: found ? parseFloat(found.revenue) : 0, orders: found ? parseInt(found.orders) : 0 };
    });
  }

  static async getTopProducts(limit = 10) {
    return OrderItem.findAll({
      attributes: ['product_id', 'product_name', [fn('SUM', col('quantity')), 'total_sold'], [fn('SUM', col('subtotal')), 'total_revenue']],
      group: ['product_id', 'product_name'],
      order: [[fn('SUM', col('quantity')), 'DESC']],
      limit, raw: true
    });
  }

  static async getTopCategories() {
    return Category.findAll({
      attributes: ['id', 'name', [fn('SUM', col('products->orderItems.subtotal')), 'total_revenue'], [fn('SUM', col('products->orderItems.quantity')), 'total_sold']],
      include: [{ model: Product, as: 'products', attributes: [], include: [{ model: OrderItem, as: 'orderItems', attributes: [] }] }],
      group: ['Category.id'],
      order: [[literal('total_revenue'), 'DESC']],
      raw: true
    });
  }

  static async getRecentOrders(limit = 10) {
    return Order.findAll({
      limit, order: [['created_at', 'DESC']],
      include: [{ model: User, as: 'user', attributes: ['id', 'name', 'email'] }]
    });
  }

  static async getInventoryAlerts() {
    const lowStock = await Product.findAll({ where: { stock_quantity: { [Op.between]: [1, 10] }, status: 'active' }, order: [['stock_quantity', 'ASC']] });
    const outOfStock = await Product.findAll({ where: { stock_quantity: 0, status: 'active' } });
    return { lowStock, outOfStock };
  }
}

module.exports = DashboardService;
