require('dotenv').config();
const app = require('./src/app');
const connectDB = require('./src/config/db');
const { PORT } = require('./src/config/env');
const logger = require('./src/utils/logger');
const WebSocket = require('ws');
const { callAI } = require('./src/utils/aiService');

// Connect to MongoDB
connectDB();



// WebSocket server
const wss = new WebSocket.Server({ port: 8082 });

wss.on('connection', (ws) => {
  console.log('New WebSocket connection established');

  ws.on('message', async (data) => {
    try {
      const message = JSON.parse(data.toString());
      if (message.question) {
        // Call AI API with streaming
        let aiMessageId = null;
        await callAI(message.question, process.env.AI_PROVIDER || 'gemini', (chunk) => {
          // Send chunk
          ws.send(JSON.stringify({ chunk }));
        });
        // Send end of response
        ws.send(JSON.stringify({ answer: 'END' }));
      }
    } catch (error) {
      console.error('Error processing message:', error);
      ws.send(JSON.stringify({ error: 'Failed to process message' }));
    }
  });

  ws.on('close', () => {
    console.log('WebSocket connection closed');
  });
});

console.log('WebSocket server running on ws://localhost:8082');

process.on('unhandledRejection', (err) => {
  logger.error('Unhandled Promise Rejection:', err.message || err);
  server.close(() => {
    process.exit(1);
  });
});

process.on('uncaughtException', (err) => {
  logger.error('Uncaught Exception:', err.message || err);
  process.exit(1);
});
const server = app.listen(PORT, () => {
  logger.info(`Server running on port ${PORT} in ${process.env.NODE_ENV || 'development'} mode`);
  console.log(`\n✅ Hospital Management System API Server`);
  console.log(`📍 Running on http://localhost:${PORT}`);
  console.log(`🔗 API Base: http://localhost:${PORT}/api`);
  console.log(`📚 Frontend: ${process.env.FRONTEND_URL || 'http://localhost:5173'}\n`);
});