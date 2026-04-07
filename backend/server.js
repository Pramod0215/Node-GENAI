const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:5173',
  credentials: true,
}));
app.use(express.json());

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({ status: 'Hospital Management System API is running' });
});

// ============= AUTH ENDPOINTS =============
app.post('/api/auth/login', (req, res) => {
  const { email, password } = req.body;
  
  // TODO: Implement actual login logic with database and JWT
  // This is a sample response
  res.json({
    success: true,
    token: 'sample-jwt-token',
    user: {
      id: '1',
      email: email || 'user@example.com',
      firstName: 'John',
      lastName: 'Doe',
      role: 'patient',
      profileImage: null,
      createdAt: new Date().toISOString(),
    },
  });
});

app.post('/api/auth/signup', (req, res) => {
  const { email, firstName, lastName, role, phone } = req.body;
  
  // TODO: Implement actual signup logic with database, password hashing, and JWT
  res.json({
    success: true,
    token: 'sample-jwt-token',
    user: {
      id: '1',
      email,
      firstName,
      lastName,
      role,
      phone,
      profileImage: null,
      createdAt: new Date().toISOString(),
    },
  });
});

app.post('/api/auth/logout', (req, res) => {
  // TODO: Implement logout logic (invalidate token, etc.)
  res.json({ success: true, message: 'Logged out successfully' });
});

app.get('/api/auth/profile', (req, res) => {
  // TODO: Verify JWT token and fetch user profile
  res.json({
    id: '1',
    email: 'user@example.com',
    firstName: 'John',
    lastName: 'Doe',
    role: 'patient',
    phone: '123-456-7890',
    profileImage: null,
    createdAt: new Date().toISOString(),
  });
});

// ============= PATIENTS ENDPOINTS =============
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