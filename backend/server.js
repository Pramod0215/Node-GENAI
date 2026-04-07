require('dotenv').config();
const app = require('./src/app');
const connectDB = require('./src/config/db');
const { PORT } = require('./src/config/env');
const logger = require('./src/utils/logger');

// Connect to MongoDB
connectDB();

const server = app.listen(PORT, () => {
  logger.info(`Server running on port ${PORT} in ${process.env.NODE_ENV || 'development'} mode`);
  console.log(`\n✅ Hospital Management System API Server`);
  console.log(`📍 Running on http://localhost:${PORT}`);
  console.log(`🔗 API Base: http://localhost:${PORT}/api`);
  console.log(`📚 Frontend: ${process.env.FRONTEND_URL || 'http://localhost:5173'}\n`);
});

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