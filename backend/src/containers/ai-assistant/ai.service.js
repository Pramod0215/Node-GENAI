const axios = require('axios');
const { OPENAI_API_KEY } = require('../../config/env');
const logger = require('../../utils/logger');
console.log('AI Service initialized with OpenAI API Key:', !!OPENAI_API_KEY);
// In-memory storage for chat sessions (in production, use Redis or database)
const chatSessions = new Map();

class AIService {
  // Process user message and get AI response
  async processMessage(message, userId, sessionId = null) {
    try {
      // Generate session ID if not provided
      if (!sessionId) {
        sessionId = `session_${userId}_${Date.now()}`;
      }

      // Get or create chat session
      if (!chatSessions.has(sessionId)) {
        chatSessions.set(sessionId, {
          userId,
          messages: [],
          createdAt: new Date(),
          updatedAt: new Date()
        });
      }

      const session = chatSessions.get(sessionId);

      // Add user message to session
      const userMessage = {
        id: `msg_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
        sender: 'user',
        content: message,
        timestamp: new Date().toISOString()
      };

      session.messages.push(userMessage);
      session.updatedAt = new Date();

      // Get AI response
      const aiResponse = await this.getAIResponse(message, session.messages);

      // Add AI response to session
      const aiMessage = {
        id: `msg_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
        sender: 'assistant',
        content: aiResponse,
        timestamp: new Date().toISOString()
      };

      session.messages.push(aiMessage);

      logger.info(`AI chat processed for user: ${userId}, session: ${sessionId}`);

      return {
        sessionId,
        userMessage,
        aiMessage,
        sessionInfo: {
          messageCount: session.messages.length,
          createdAt: session.createdAt,
          updatedAt: session.updatedAt
        }
      };
    } catch (error) {
      logger.error('Process message error:', error.message);
      throw error;
    }
  }

  // Get AI response from OpenAI API
  async getAIResponse(message, conversationHistory = []) {
    try {
      if (!OPENAI_API_KEY) {
        // Fallback response if no API key
        return this.getFallbackResponse(message);
      }

      // Prepare messages for OpenAI API
      const messages = [
        {
          role: 'system',
          content: `You are a helpful AI assistant for a Hospital Management System. You can help with:
          - General health information and advice
          - Appointment scheduling guidance
          - Medical terminology explanations
          - Hospital service information
          - General wellness tips

          Important: Always remind users that you are not a substitute for professional medical advice.
          If users ask about specific medical conditions or treatments, encourage them to consult with healthcare professionals.`
        }
      ];

      // Add recent conversation history (last 10 messages to stay within token limits)
      const recentMessages = conversationHistory.slice(-10);
      recentMessages.forEach(msg => {
        messages.push({
          role: msg.sender === 'user' ? 'user' : 'assistant',
          content: msg.content
        });
      });

      // Add current message
      messages.push({
        role: 'user',
        content: message
      });

      const response = await axios.post(
        'https://api.openai.com/v1/chat/completions',
        {
          model: 'gpt-3.5-turbo',
          messages,
          max_tokens: 500,
          temperature: 0.7
        },
        {
          headers: {
            'Authorization': `Bearer ${OPENAI_API_KEY}`,
            'Content-Type': 'application/json'
          },
          timeout: 30000
        }
      );

      return response.data.choices[0].message.content.trim();
    } catch (error) {
      logger.error('OpenAI API error:', error.message);
      // Fallback to predefined responses
      return this.getFallbackResponse(message);
    }
  }

  // Fallback responses when OpenAI API is not available
  getFallbackResponse(message) {
    const lowerMessage = message.toLowerCase();

    if (lowerMessage.includes('appointment') || lowerMessage.includes('schedule')) {
      return "I can help you understand how to schedule appointments in our hospital system. You can book appointments through the patient portal or by contacting our reception. For urgent medical issues, please call emergency services or visit our emergency department immediately.";
    }

    if (lowerMessage.includes('billing') || lowerMessage.includes('payment') || lowerMessage.includes('invoice')) {
      return "For billing inquiries, you can view your invoices in the billing section of your patient portal. Payment can be made online, by phone, or in person at our billing office. If you have insurance, please bring your insurance card to your appointment.";
    }

    if (lowerMessage.includes('emergency') || lowerMessage.includes('urgent')) {
      return "For medical emergencies, please call emergency services (911) immediately or go to the nearest emergency room. Our hospital emergency department is open 24/7 for urgent care needs.";
    }

    if (lowerMessage.includes('hours') || lowerMessage.includes('open')) {
      return "Our hospital is open 24/7 for emergency services. Regular clinic hours are Monday-Friday 8:00 AM - 6:00 PM, Saturday 9:00 AM - 2:00 PM. Please check specific department hours as they may vary.";
    }

    if (lowerMessage.includes('contact') || lowerMessage.includes('phone')) {
      return "You can contact us at: Main Hospital: (555) 123-4567, Emergency: (555) 911-0000, Appointments: (555) 123-4568. Our address is 123 Medical Center Drive, Healthcare City.";
    }

    // Default response
    return "I'm here to help with information about our hospital services, appointment scheduling, and general health inquiries. For specific medical advice or treatment recommendations, please consult with our healthcare professionals. How can I assist you today?";
  }

  // Get chat history for a user
  async getChatHistory(userId, page = 1, limit = 20) {
    try {
      const userSessions = [];

      // Find all sessions for this user
      for (const [sessionId, session] of chatSessions.entries()) {
        if (session.userId === userId) {
          userSessions.push({
            sessionId,
            ...session
          });
        }
      }

      // Sort by updated time (most recent first)
      userSessions.sort((a, b) => new Date(b.updatedAt) - new Date(a.updatedAt));

      // Pagination
      const startIndex = (page - 1) * limit;
      const endIndex = startIndex + limit;
      const paginatedSessions = userSessions.slice(startIndex, endIndex);

      return {
        sessions: paginatedSessions,
        pagination: {
          page,
          limit,
          total: userSessions.length,
          pages: Math.ceil(userSessions.length / limit)
        }
      };
    } catch (error) {
      logger.error('Get chat history error:', error.message);
      throw error;
    }
  }

  // Clear chat history
  async clearChatHistory(userId, sessionId = null) {
    try {
      if (sessionId) {
        // Clear specific session
        const session = chatSessions.get(sessionId);
        if (session && session.userId === userId) {
          chatSessions.delete(sessionId);
          logger.info(`Chat session cleared: ${sessionId} for user: ${userId}`);
        } else {
          throw new Error('Session not found or access denied');
        }
      } else {
        // Clear all sessions for user
        const sessionsToDelete = [];
        for (const [sid, session] of chatSessions.entries()) {
          if (session.userId === userId) {
            sessionsToDelete.push(sid);
          }
        }

        sessionsToDelete.forEach(sid => chatSessions.delete(sid));
        logger.info(`All chat sessions cleared for user: ${userId}`);
      }
    } catch (error) {
      logger.error('Clear chat history error:', error.message);
      throw error;
    }
  }

  // Clean up old sessions (call this periodically)
  cleanupOldSessions(maxAgeHours = 24) {
    const maxAge = maxAgeHours * 60 * 60 * 1000; // Convert to milliseconds
    const now = Date.now();

    for (const [sessionId, session] of chatSessions.entries()) {
      if (now - new Date(session.updatedAt).getTime() > maxAge) {
        chatSessions.delete(sessionId);
      }
    }

    logger.info(`Cleaned up old chat sessions. Active sessions: ${chatSessions.size}`);
  }
}

module.exports = new AIService();