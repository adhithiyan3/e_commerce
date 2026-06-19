const AuthService = require('../services/auth.service');
const ApiResponse = require('../utils/response');

class AuthController {
  static async register(req, res, next) {
    try {
      const { user, token } = await AuthService.register(req.body);
      ApiResponse.created(res, { user, token }, 'Registration successful');
    } catch (error) { next(error); }
  }

  static async login(req, res, next) {
    try {
      const { email, password } = req.body;
      const { user, token } = await AuthService.login(email, password);
      ApiResponse.success(res, { user, token }, 'Login successful');
    } catch (error) { next(error); }
  }

  static async getMe(req, res, next) {
    try {
      const user = await AuthService.getProfile(req.user.id);
      ApiResponse.success(res, { user });
    } catch (error) { next(error); }
  }

  static async logout(req, res) {
    ApiResponse.success(res, null, 'Logged out successfully');
  }
}

module.exports = AuthController;
