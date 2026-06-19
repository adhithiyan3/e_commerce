const router = require('express').Router();
const WishlistController = require('../controllers/wishlist.controller');
const { authenticate, authorize } = require('../middleware/auth');

router.get('/', authenticate, authorize('customer'), WishlistController.getWishlist);
router.post('/', authenticate, authorize('customer'), WishlistController.add);
router.delete('/:productId', authenticate, authorize('customer'), WishlistController.remove);

module.exports = router;
