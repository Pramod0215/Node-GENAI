require('dotenv').config();
const app = require('./src/app');
const connectDB = require('./src/config/db');
const { PORT } = require('./src/config/env');
const logger = require('./src/utils/logger');

// Connect to MongoDB
connectDB();

// Function to find available port
function findAvailablePort(startPort) {
  return new Promise((resolve, reject) => {
    const net = require('net');
    const server = net.createServer();

    server.listen(startPort, () => {
      server.close(() => resolve(startPort));
    });

    server.on('error', () => {
      // Port is in use, try next port
      findAvailablePort(startPort + 1).then(resolve).catch(reject);
    });
  });
}

// Start server with automatic port finding
async function startServer() {
  try {
    const availablePort = await findAvailablePort(PORT);
    const server = app.listen(availablePort, () => {
      logger.info(`Server running on port ${availablePort} in ${process.env.NODE_ENV || 'development'} mode`);
      console.log(`🚀 Hospital Management System API running on port ${availablePort}`);
      console.log(`📊 Health check: http://localhost:${availablePort}/health`);
    });

    // Handle unhandled promise rejections
    process.on('unhandledRejection', (err, promise) => {
      logger.error('Unhandled Promise Rejection:', err.message);
      // Close server & exit process
      server.close(() => {
        process.exit(1);
      });
    });

    // Handle uncaught exceptions
    process.on('uncaughtException', (err) => {
      logger.error('Uncaught Exception:', err.message);
      process.exit(1);
    });

  } catch (error) {
    logger.error('Failed to start server:', error.message);
    process.exit(1);
  }
}

startServer();
app.get('/api/patients', (req, res) => {
  // TODO: Fetch all patients from database
  res.json([
    {
      id: '1',
      firstName: 'Jane',
      lastName: 'Smith',
      email: 'jane@example.com',
      phone: '456-789-0123',
      dateOfBirth: '1985-05-20',
      gender: 'female',
      bloodType: 'O+',
      address: '456 Oak St',
      city: 'Los Angeles',
      state: 'CA',
      zipCode: '90001',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    },
  ]);
});

app.get('/api/patients/:id', (req, res) => {
  // TODO: Fetch specific patient by ID
  res.json({
    id: req.params.id,
    firstName: 'Jane',
    lastName: 'Smith',
    email: 'jane@example.com',
    phone: '456-789-0123',
    dateOfBirth: '1985-05-20',
    gender: 'female',
    bloodType: 'O+',
    address: '456 Oak St',
    city: 'Los Angeles',
    state: 'CA',
    zipCode: '90001',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  });
});

app.post('/api/patients', (req, res) => {
  // TODO: Create new patient in database
  res.status(201).json({
    id: '1',
    ...req.body,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  });
});

app.put('/api/patients/:id', (req, res) => {
  // TODO: Update patient in database
  res.json({
    id: req.params.id,
    ...req.body,
    updatedAt: new Date().toISOString(),
  });
});

app.delete('/api/patients/:id', (req, res) => {
  // TODO: Delete patient from database
  res.json({ success: true, message: 'Patient deleted successfully' });
});

// ============= APPOINTMENTS ENDPOINTS =============
app.get('/api/appointments', (req, res) => {
  // TODO: Fetch appointments from database
  res.json([]);
});

app.get('/api/appointments/:id', (req, res) => {
  // TODO: Fetch specific appointment
  res.json({});
});

app.post('/api/appointments', (req, res) => {
  // TODO: Create appointment in database
  res.status(201).json({
    id: '1',
    ...req.body,
    createdAt: new Date().toISOString(),
  });
});

app.put('/api/appointments/:id', (req, res) => {
  // TODO: Update appointment
  res.json({
    id: req.params.id,
    ...req.body,
  });
});

app.put('/api/appointments/:id/cancel', (req, res) => {
  // TODO: Cancel appointment
  res.json({
    id: req.params.id,
    status: 'cancelled',
  });
});

app.get('/api/doctors', (req, res) => {
  // TODO: Fetch doctors list
  res.json([]);
});

app.get('/api/doctors/:id/availability', (req, res) => {
  // TODO: Fetch doctor availability
  res.json([]);
});

// ============= BILLING ENDPOINTS =============
app.get('/api/invoices', (req, res) => {
  // TODO: Fetch invoices from database
  res.json([]);
});

app.get('/api/invoices/:id', (req, res) => {
  // TODO: Fetch specific invoice
  res.json({});
});

app.post('/api/invoices/generate', (req, res) => {
  // TODO: Generate invoice
  res.status(201).json({
    id: '1',
    ...req.body,
  });
});

app.put('/api/invoices/:id', (req, res) => {
  // TODO: Update invoice/payment status
  res.json({
    id: req.params.id,
    ...req.body,
  });
});

// ============= DASHBOARD ENDPOINTS =============
app.get('/api/dashboard/stats', (req, res) => {
  // TODO: Calculate and fetch dashboard statistics
  res.json({
    totalPatients: 245,
    totalAppointments: 89,
    pendingBills: 12,
    completedAppointments: 156,
    averageRating: 4.8,
  });
});

// ============= AI ASSISTANT ENDPOINTS =============
app.post('/api/ai/chat', (req, res) => {
  const { message } = req.body;
  
  // TODO: Integrate with AI service (OpenAI, Gemini, etc.)
  // This is a simple mock response
  res.json({
    id: Date.now(),
    sender: 'assistant',
    content: `Thank you for your message: "${message}". This is a mock response. Connect this to your AI backend service.`,
    timestamp: new Date().toISOString(),
  });
});

app.get('/api/ai/chat/:sessionId', (req, res) => {
  // TODO: Fetch conversation history
  res.json([]);
});

// ============= ERROR HANDLING =============
// 404 handler
app.use((req, res) => {
  res.status(404).json({
    success: false,
    error: 'Route not found',
    path: req.path,
  });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error('Error:', err);
  res.status(500).json({
    success: false,
    error: 'Internal Server Error',
    message: process.env.NODE_ENV === 'development' ? err.message : undefined,
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`\n✅ Hospital Management System API Server`);
  console.log(`📍 Running on http://localhost:${PORT}`);
  console.log(`🔗 API Base: http://localhost:${PORT}/api`);
  console.log(`📚 Frontend: ${process.env.FRONTEND_URL || 'http://localhost:5173'}\n`);
});