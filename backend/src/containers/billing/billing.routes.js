const express = require('express');
const billingController = require('./billing.controller');
const { authenticateToken, authorizeRoles } = require('../../middlewares/auth.middleware');
const { validate, validateQuery, createInvoiceSchema, updateInvoiceSchema, markAsPaidSchema, querySchema } = require('./billing.validation');

const router = express.Router();

// All routes require authentication
router.use(authenticateToken);

// Get billing statistics (accessible by all authenticated users)
router.get('/stats', billingController.getBillingStats);

// Generate invoice for completed appointment
router.post('/generate/:appointmentId', authorizeRoles('doctor', 'admin'), billingController.generateInvoiceForAppointment);

// Get all invoices with filtering and pagination
router.get('/', validateQuery(querySchema), billingController.getInvoices);

// Get invoice by ID
router.get('/:id', billingController.getInvoiceById);

// Create invoice (only doctors and admins)
router.post('/', authorizeRoles('doctor', 'admin'), validate(createInvoiceSchema), billingController.createInvoice);

// Update invoice (only doctors and admins)
router.put('/:id', authorizeRoles('doctor', 'admin'), validate(updateInvoiceSchema), billingController.updateInvoice);

// Mark invoice as paid (only doctors and admins)
router.patch('/:id/pay', authorizeRoles('doctor', 'admin'), validate(markAsPaidSchema), billingController.markAsPaid);

// Cancel invoice (only admins)
router.patch('/:id/cancel', authorizeRoles('admin'), billingController.cancelInvoice);

module.exports = router;