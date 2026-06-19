const router = require('express').Router();
const CategoryController = require('../controllers/category.controller');
const { authenticate, authorize } = require('../middleware/auth');
const { categoryValidation } = require('../validators/category.validator');
const validate = require('../middleware/validate');

router.get('/', CategoryController.getAll);
router.get('/:slug', CategoryController.getBySlug);
router.post('/', authenticate, authorize('admin'), categoryValidation, validate, CategoryController.create);
router.put('/:id', authenticate, authorize('admin'), categoryValidation, validate, CategoryController.update);
router.delete('/:id', authenticate, authorize('admin'), CategoryController.delete);

module.exports = router;
