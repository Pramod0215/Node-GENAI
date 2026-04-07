const aiService = require('./ai.service');
const ApiResponse = require('../../utils/apiResponse');
const logger = require('../../utils/logger');

class AIController {
  // Chat with AI assistant
  async chat(req, res, next) {
    try {
      const { message, sessionId } = req.body;
      const userId = req.user.userId;

      if (!message || message.trim().length === 0) {
        return res.status(400).json(
          ApiResponse.error('Message is required')
        );
      }

      const response = await aiService.processMessage(message, userId, sessionId);

      res.json(
        ApiResponse.success('AI response generated successfully', response)
      );
    } catch (error) {
      logger.error('AI chat controller error:', error.message);
      next(error);
    }
  }

  // Get chat history
  async getChatHistory(req, res, next) {
    try {
      const userId = req.user.userId;
      const { page = 1, limit = 20 } = req.query;

      const history = await aiService.getChatHistory(userId, parseInt(page), parseInt(limit));

      res.json(
        ApiResponse.success('Chat history retrieved successfully', history)
      );
    } catch (error) {
      logger.error('Get chat history controller error:', error.message);
      next(error);
    }
  }

  // Clear chat history
  async clearChatHistory(req, res, next) {
    try {
      const userId = req.user.userId;
      const { sessionId } = req.body;

      await aiService.clearChatHistory(userId, sessionId);

      res.json(
        ApiResponse.success('Chat history cleared successfully')
      );
    } catch (error) {
      logger.error('Clear chat history controller error:', error.message);
      next(error);
    }
  }
}

module.exports = new AIController();