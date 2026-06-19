const { User, Order, ActivityLog } = require('../models');
const { getPagination, getPagingData } = require('../utils/pagination');

class UserService {
  static async updateProfile(userId, data) {
    const user = await User.findByPk(userId);
    if (!user) {
      const error = new Error('User not found');
      error.statusCode = 404;
      throw error;
    }

    const allowedFields = ['name', 'phone', 'address', 'city', 'state', 'zip_code'];
    const updateData = {};
    allowedFields.forEach(field => {
      if (data[field] !== undefined) updateData[field] = data[field];
    });

    await user.update(updateData);
    return user;
  }

  static async changePassword(userId, currentPassword, newPassword) {
    const user = await User.findByPk(userId);
    if (!user) {
      const error = new Error('User not found');
      error.statusCode = 404;
      throw error;
    }

    const isMatch = await user.comparePassword(currentPassword);
    if (!isMatch) {
      const error = new Error('Current password is incorrect');
      error.statusCode = 400;
      throw error;
    }

    user.password = newPassword;
    await user.save();
    return true;
  }

  static async getAllCustomers(query) {
    const { page, limit, offset } = getPagination(query);
    const where = { role: 'customer' };

    if (query.search) {
      const { Op } = require('sequelize');
      where[Op.or] = [
        { name: { [Op.like]: `%${query.search}%` } },
        { email: { [Op.like]: `%${query.search}%` } }
      ];
    }

    if (query.status) {
      where.status = query.status;
    }

    const { sequelize } = require('../models');
    const data = await User.findAndCountAll({
      where,
      limit,
      offset,
      order: [['created_at', 'DESC']],
      attributes: {
        exclude: ['password'],
        include: [
          [
            sequelize.literal(`(
              SELECT COUNT(*)
              FROM orders
              WHERE orders.user_id = User.id
            )`),
            'total_orders'
          ],
          [
            sequelize.literal(`(
              SELECT COALESCE(SUM(total_amount), 0)
              FROM orders
              WHERE orders.user_id = User.id
            )`),
            'total_spent'
          ]
        ]
      }
    });

    return getPagingData(data, page, limit);
  }

  static async getCustomerById(id) {
    const user = await User.findOne({
      where: { id, role: 'customer' },
      attributes: { exclude: ['password'] },
      include: [
        {
          model: Order,
          as: 'orders',
          limit: 10,
          order: [['created_at', 'DESC']]
        }
      ]
    });

    if (!user) {
      const error = new Error('Customer not found');
      error.statusCode = 404;
      throw error;
    }

    // Get activity logs
    const activityLogs = await ActivityLog.findAll({
      where: { user_id: id },
      limit: 20,
      order: [['created_at', 'DESC']]
    });

    return { user, activityLogs };
  }
}

module.exports = UserService;
