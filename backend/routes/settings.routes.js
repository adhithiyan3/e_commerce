const router = require('express').Router();
const SettingsController = require('../controllers/settings.controller');
const { authenticate, authorize } = require('../middleware/auth');

// Require authentication and admin role for all settings endpoints
router.use(authenticate, authorize('admin'));

router.get('/', SettingsController.getSettings);
router.post('/', SettingsController.updateSettings);

module.exports = router;
