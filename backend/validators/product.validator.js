const { body } = require('express-validator');

const productValidation = [
  body('name')
    .trim()
    .notEmpty().withMessage('Product name is required')
    .isLength({ max: 200 }).withMessage('Product name must not exceed 200 characters'),
  body('category_id')
    .notEmpty().withMessage('Category is required')
    .isInt({ min: 1 }).withMessage('Invalid category'),
  body('price')
    .notEmpty().withMessage('Price is required')
    .isFloat({ min: 0 }).withMessage('Price must be a positive number'),
  body('compare_price')
    .optional({ nullable: true })
    .isFloat({ min: 0 }).withMessage('Compare price must be a positive number'),
  body('description')
    .optional()
    .trim(),
  body('short_description')
    .optional()
    .trim()
    .isLength({ max: 500 }).withMessage('Short description must not exceed 500 characters'),
  body('sku')
    .optional()
    .trim()
    .isLength({ max: 50 }).withMessage('SKU must not exceed 50 characters'),
  body('stock_quantity')
    .optional()
    .isInt({ min: 0 }).withMessage('Stock quantity must be a non-negative integer'),
  body('status')
    .optional()
    .isIn(['active', 'inactive', 'draft']).withMessage('Invalid status'),
  body('featured')
    .optional()
    .isBoolean().withMessage('Featured must be true or false')
];

const productUpdateValidation = [
  body('name')
    .optional()
    .trim()
    .isLength({ max: 200 }).withMessage('Product name must not exceed 200 characters'),
  body('category_id')
    .optional()
    .isInt({ min: 1 }).withMessage('Invalid category'),
  body('price')
    .optional()
    .isFloat({ min: 0 }).withMessage('Price must be a positive number'),
  body('compare_price')
    .optional({ nullable: true })
    .isFloat({ min: 0 }).withMessage('Compare price must be a positive number'),
  body('stock_quantity')
    .optional()
    .isInt({ min: 0 }).withMessage('Stock quantity must be a non-negative integer'),
  body('status')
    .optional()
    .isIn(['active', 'inactive', 'draft']).withMessage('Invalid status'),
  body('featured')
    .optional()
    .isBoolean().withMessage('Featured must be true or false')
];

const reviewValidation = [
  body('rating')
    .notEmpty().withMessage('Rating is required')
    .isInt({ min: 1, max: 5 }).withMessage('Rating must be an integer between 1 and 5'),
  body('comment')
    .optional()
    .trim()
    .isLength({ max: 1000 }).withMessage('Comment must not exceed 1000 characters')
];

module.exports = { productValidation, productUpdateValidation, reviewValidation };
