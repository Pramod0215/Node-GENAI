const express = require('express');
const aiController = require('./ai.controller');
const { authenticateToken } = require('../../middlewares/auth.middleware');

const router = express.Router();

// All routes require authentication
router.use(authenticateToken);

// Chat with AI assistant
router.post('/chat', aiController.chat);

// Get chat history
router.get('/history', aiController.getChatHistory);

// Clear chat history
router.delete('/history', aiController.clearChatHistory);

module.exports = router;