const express = require('express');
const router = express.Router();
const authMiddleware = require('../middleware/authMiddleware');
const {
  generateAI,
  getStatus,
  previewPrompt,
} = require('../controllers/aiController');

// AI status check can be checked with or without auth
router.get('/status', getStatus);

// Generation and prompt preview require authenticated user
router.use(authMiddleware);

// POST /api/ai/generate
router.post('/generate', generateAI);

// POST /api/ai/preview-prompt
router.post('/preview-prompt', previewPrompt);

module.exports = router;
