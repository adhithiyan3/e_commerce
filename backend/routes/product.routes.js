const router = require('express').Router();
const ProductController = require('../controllers/product.controller');
const { authenticate, authorize, optionalAuth } = require('../middleware/auth');
const { productValidation, productUpdateValidation, reviewValidation } = require('../validators/product.validator');
const validate = require('../middleware/validate');
const upload = require('../config/multer');

router.get('/', optionalAuth, ProductController.getAll);
router.get('/:slug', optionalAuth, ProductController.getBySlug);
router.get('/:id/recommendations', ProductController.getRecommendations);

// Reviews routes
router.get('/:productId/reviews', ProductController.getReviews);
router.get('/:productId/reviews/eligibility', authenticate, ProductController.checkReviewEligibility);
router.post('/:productId/reviews', authenticate, (req, res, next) => { req.uploadType = 'reviews'; next(); }, upload.array('images', 5), reviewValidation, validate, ProductController.createReview);
router.put('/:productId/reviews', authenticate, (req, res, next) => { req.uploadType = 'reviews'; next(); }, upload.array('images', 5), reviewValidation, validate, ProductController.updateReview);

// Admin routes
router.post('/', authenticate, authorize('admin'), productValidation, validate, ProductController.create);
router.put('/:id', authenticate, authorize('admin'), productUpdateValidation, validate, ProductController.update);
router.delete('/:id', authenticate, authorize('admin'), ProductController.delete);
router.post('/:id/images', authenticate, authorize('admin'), (req, res, next) => { req.uploadType = 'products'; next(); }, upload.array('images', 5), ProductController.uploadImages);
router.delete('/images/:imageId', authenticate, authorize('admin'), ProductController.deleteImage);
router.put('/images/:imageId/primary', authenticate, authorize('admin'), ProductController.setPrimaryImage);

module.exports = router;
