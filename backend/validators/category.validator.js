const { body } = require('express-validator');

const categoryValidation = [
  body('name')
    .trim()
    .notEmpty().withMessage('Category name is required')
    .isLength({ max: 100 }).withMessage('Category name must not exceed 100 characters'),
  body('description')
    .optional()
    .trim(),
  body('status')
    .optional()
    .isIn(['active', 'inactive']).withMessage('Status must be active or inactive')
];

module.exports = { categoryValidation };
