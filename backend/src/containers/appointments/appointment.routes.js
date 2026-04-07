const express = require('express');
const appointmentController = require('./appointment.controller');
const { authenticateToken, authorizeRoles } = require('../../middlewares/auth.middleware');
const { validate, validateQuery, validateParams, createAppointmentSchema, updateAppointmentSchema, cancelAppointmentSchema, querySchema } = require('./appointment.validation');

const router = express.Router();

// All routes require authentication
router.use(authenticateToken);

// Get appointment statistics (accessible by all authenticated users)
router.get('/stats', appointmentController.getAppointmentStats);

// Get available time slots for a doctor
router.get('/slots/:doctorId/:date', appointmentController.getAvailableSlots);

// Get all appointments with filtering and pagination
router.get('/', validateQuery(querySchema), appointmentController.getAppointments);

// Get appointment by ID
router.get('/:id', appointmentController.getAppointmentById);

// Create appointment (patients can book for themselves, doctors/admins can book for others)
router.post('/', validate(createAppointmentSchema), appointmentController.createAppointment);

// Update appointment (only doctors and admins)
router.put('/:id', authorizeRoles('doctor', 'admin'), validate(updateAppointmentSchema), appointmentController.updateAppointment);

// Cancel appointment
router.patch('/:id/cancel', validate(cancelAppointmentSchema), appointmentController.cancelAppointment);

module.exports = router;