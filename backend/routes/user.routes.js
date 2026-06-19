const router = require('express').Router();
const UserController = require('../controllers/user.controller');
const { authenticate, authorize } = require('../middleware/auth');
const { changePasswordValidation } = require('../validators/auth.validator');
const validate = require('../middleware/validate');

router.get('/profile', authenticate, UserController.getProfile);
router.put('/profile', authenticate, UserController.updateProfile);
router.put('/change-password', authenticate, changePasswordValidation, validate, UserController.changePassword);

// Admin routes
router.get('/', authenticate, authorize('admin'), UserController.getAllCustomers);
router.get('/:id', authenticate, authorize('admin'), UserController.getCustomerById);

module.exports = router;
