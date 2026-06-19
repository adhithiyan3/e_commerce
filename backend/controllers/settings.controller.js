const SettingsService = require('../services/settings.service');
const ApiResponse = require('../utils/response');

class SettingsController {
  static async getSettings(req, res, next) {
    try {
      const settings = SettingsService.getSettings();
      ApiResponse.success(res, { settings });
    } catch (error) {
      next(error);
    }
  }

  static async updateSettings(req, res, next) {
    try {
      const settings = SettingsService.updateSettings(req.body);
      ApiResponse.success(res, { settings }, 'Settings updated successfully');
    } catch (error) {
      next(error);
    }
  }
}

module.exports = SettingsController;
