const express = require('express');
const router = express.Router();
const authMiddleware = require('../middleware/authMiddleware');
const {
  evaluatePlan,
  getPlanEvaluation,
} = require('../controllers/evaluationController');

router.use(authMiddleware);

// POST /api/evaluation/:planId
router.post('/:planId', evaluatePlan);

// GET /api/evaluation/:planId
router.get('/:planId', getPlanEvaluation);

module.exports = router;
