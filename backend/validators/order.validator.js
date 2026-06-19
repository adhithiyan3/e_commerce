const { body } = require('express-validator');

const orderValidation = [
  body('shipping_address')
    .trim()
    .notEmpty().withMessage('Shipping address is required'),
  body('shipping_city')
    .trim()
    .notEmpty().withMessage('City is required')
    .isLength({ max: 100 }).withMessage('City must not exceed 100 characters'),
  body('shipping_state')
    .trim()
    .notEmpty().withMessage('State is required')
    .isLength({ max: 100 }).withMessage('State must not exceed 100 characters'),
  body('shipping_zip')
    .trim()
    .notEmpty().withMessage('ZIP code is required')
    .isLength({ max: 20 }).withMessage('ZIP code must not exceed 20 characters'),
  body('payment_method')
    .optional()
    .isIn(['cod', 'card', 'upi']).withMessage('Invalid payment method'),
  body('notes')
    .optional()
    .trim()
];

const updateOrderStatusValidation = [
  body('status')
    .notEmpty().withMessage('Status is required')
    .isIn(['pending', 'processing', 'shipped', 'out_for_delivery', 'delivered', 'cancelled'])
    .withMessage('Invalid order status')
];

module.exports = { orderValidation, updateOrderStatusValidation };
