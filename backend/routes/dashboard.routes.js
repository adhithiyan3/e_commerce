const router = require('express').Router();
const DashboardController = require('../controllers/dashboard.controller');
const { authenticate, authorize } = require('../middleware/auth');

router.use(authenticate, authorize('admin'));

router.get('/stats', DashboardController.getStats);
router.get('/revenue-chart', DashboardController.getRevenueChart);
router.get('/top-products', DashboardController.getTopProducts);
router.get('/top-categories', DashboardController.getTopCategories);
router.get('/recent-orders', DashboardController.getRecentOrders);
router.get('/inventory-alerts', DashboardController.getInventoryAlerts);

module.exports = router;
