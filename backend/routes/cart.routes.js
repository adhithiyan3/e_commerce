const router = require('express').Router();
const CartController = require('../controllers/cart.controller');
const { authenticate, authorize } = require('../middleware/auth');

router.get('/', authenticate, authorize('customer'), CartController.getCart);
router.post('/items', authenticate, authorize('customer'), CartController.addItem);
router.put('/items/:id', authenticate, authorize('customer'), CartController.updateItem);
router.delete('/items/:id', authenticate, authorize('customer'), CartController.removeItem);
router.delete('/', authenticate, authorize('customer'), CartController.clearCart);

module.exports = router;
