const { GoogleGenerativeAI } = require('@google/generative-ai');
const OpenAI = require('openai');
require('dotenv').config();

// Initialize AI clients
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

/**
 * Calls the AI API with streaming support
 * @param {string} prompt - The user prompt
 * @param {string} provider - 'openai' or 'gemini'
 * @param {function} onChunk - Callback for each chunk
 * @returns {Promise<string>} - The full AI response
 */
async function callAI(prompt, provider = 'gemini', onChunk = null) {
  try {
    if (provider === 'openai') {
      // Use OpenAI API with streaming
      const stream = await openai.chat.completions.create({
        model: 'gpt-3.5-turbo',
        messages: [{ role: 'user', content: prompt }],
        max_tokens: 1000,
        stream: true,
      });

      let fullResponse = '';
      for await (const chunk of stream) {
        const content = chunk.choices[0]?.delta?.content || '';
        if (content) {
          fullResponse += content;
          if (onChunk) onChunk(content);
        }
      }
      return fullResponse;
    } else if (provider === 'gemini') {
      // Use Gemini API
      const model = genAI.getGenerativeModel({ model: 'gemini-1.5-flash' });
      const result = await model.generateContentStream(prompt);
      
      let fullResponse = '';
      for await (const chunk of result.stream) {
        const chunkText = chunk.text();
        fullResponse += chunkText;
        if (onChunk) onChunk(chunkText);
      }
      return fullResponse;
    } else {
      throw new Error('Invalid AI provider specified');
    }
  } catch (error) {
    console.error('Error calling AI API:', error);
    // Return fallback response
    return getFallbackResponse(prompt);
  }
}

/**
 * Fallback responses when AI APIs are not available
 */
function getFallbackResponse(message) {
  const lowerMessage = message.toLowerCase();

  if (lowerMessage.includes('hello') || lowerMessage.includes('hi')) {
    return "Hello! I'm your AI health assistant. How can I help you today?";
  }

  if (lowerMessage.includes('appointment') || lowerMessage.includes('schedule')) {
    return "I can help you understand how to schedule appointments in our hospital system. You can book appointments through the patient portal or by contacting our reception. For urgent medical issues, please call emergency services or visit our emergency department immediately.";
  }

  if (lowerMessage.includes('billing') || lowerMessage.includes('payment')) {
    return "For billing inquiries, you can view your invoices in the billing section of your patient portal. Payment can be made online, by phone, or in person at our billing office.";
  }

  if (lowerMessage.includes('emergency')) {
    return "For medical emergencies, please call emergency services (911) immediately or go to the nearest emergency room. Our hospital emergency department is open 24/7.";
  }

  // Default response
  return "I'm here to help with information about our hospital services, appointment scheduling, and general health inquiries. For specific medical advice, please consult with our healthcare professionals. How can I assist you today?";
}

module.exports = { callAI };