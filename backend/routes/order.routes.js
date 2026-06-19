const router = require('express').Router();
const OrderController = require('../controllers/order.controller');
const { authenticate, authorize } = require('../middleware/auth');
const { orderValidation, updateOrderStatusValidation } = require('../validators/order.validator');
const validate = require('../middleware/validate');

router.post('/', authenticate, authorize('customer'), orderValidation, validate, OrderController.placeOrder);
router.get('/', authenticate, OrderController.getOrders);
router.get('/:id', authenticate, OrderController.getOrderById);
router.put('/:id/status', authenticate, authorize('admin'), updateOrderStatusValidation, validate, OrderController.updateStatus);

module.exports = router;
