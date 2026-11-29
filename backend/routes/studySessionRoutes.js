const express = require('express');
const router = express.Router();
const authMiddleware = require('../middleware/authMiddleware');
const {
  getSessionsByPlanId,
  toggleSessionComplete,
  updateSession,
  deleteSession,
} = require('../controllers/studySessionController');

// All study session routes require authentication
router.use(authMiddleware);

// GET /api/sessions/:planId
router.get('/:planId', getSessionsByPlanId);

// PATCH /api/sessions/:id/complete
router.patch('/:id/complete', toggleSessionComplete);

// PUT /api/sessions/:id
router.put('/:id', updateSession);

// DELETE /api/sessions/:id
router.delete('/:id', deleteSession);

module.exports = router;
