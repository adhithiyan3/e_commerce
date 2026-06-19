const router = require('express').Router();
const ReportController = require('../controllers/report.controller');
const { authenticate, authorize } = require('../middleware/auth');

router.use(authenticate, authorize('admin'));

router.get('/sales', ReportController.getSalesReport);
router.get('/revenue', ReportController.getRevenueReport);
router.get('/top-products', ReportController.getTopProductsReport);

module.exports = router;
