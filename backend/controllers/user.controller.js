const UserService = require('../services/user.service');
const ApiResponse = require('../utils/response');

class UserController {
  static async getProfile(req, res, next) {
    try {
      ApiResponse.success(res, { user: req.user });
    } catch (error) { next(error); }
  }

  static async updateProfile(req, res, next) {
    try {
      const user = await UserService.updateProfile(req.user.id, req.body);
      ApiResponse.success(res, { user }, 'Profile updated');
    } catch (error) { next(error); }
  }

  static async changePassword(req, res, next) {
    try {
      await UserService.changePassword(req.user.id, req.body.currentPassword, req.body.newPassword);
      ApiResponse.success(res, null, 'Password changed successfully');
    } catch (error) { next(error); }
  }

  static async getAllCustomers(req, res, next) {
    try {
      const result = await UserService.getAllCustomers(req.query);
      ApiResponse.paginated(res, result.items, result.pagination);
    } catch (error) { next(error); }
  }

  static async getCustomerById(req, res, next) {
    try {
      const data = await UserService.getCustomerById(req.params.id);
      ApiResponse.success(res, data);
    } catch (error) { next(error); }
  }
}

module.exports = UserController;
