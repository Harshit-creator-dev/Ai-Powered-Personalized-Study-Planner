const express = require('express');
const router = express.Router();
const authMiddleware = require('../middleware/authMiddleware');
const { getDashboardStats } = require('../controllers/dashboardController');

router.use(authMiddleware);

// GET /api/dashboard/stats
router.get('/stats', getDashboardStats);

module.exports = router;
