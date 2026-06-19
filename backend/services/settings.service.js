const fs = require('fs');
const path = require('path');

const SETTINGS_PATH = path.join(__dirname, '../config/settings.json');

class SettingsService {
  static getSettings() {
    try {
      if (!fs.existsSync(SETTINGS_PATH)) {
        return {};
      }
      const data = fs.readFileSync(SETTINGS_PATH, 'utf-8');
      return JSON.parse(data);
    } catch (error) {
      console.error('Error reading settings.json:', error);
      throw error;
    }
  }

  static updateSettings(newSettings) {
    try {
      const currentSettings = this.getSettings();
      const updatedSettings = {
        ...currentSettings,
        ...newSettings
      };
      
      // Ensure data types are kept clean
      if (updatedSettings.maintenanceMode !== undefined) {
        updatedSettings.maintenanceMode = updatedSettings.maintenanceMode === true || updatedSettings.maintenanceMode === 'true';
      }

      fs.writeFileSync(SETTINGS_PATH, JSON.stringify(updatedSettings, null, 2), 'utf-8');
      return updatedSettings;
    } catch (error) {
      console.error('Error writing settings.json:', error);
      throw error;
    }
  }
}

module.exports = SettingsService;
