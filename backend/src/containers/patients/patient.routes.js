const express = require('express');
const patientController = require('./patient.controller');
const { authenticateToken, authorizeRoles } = require('../../middlewares/auth.middleware');
const { validate, validateQuery, createPatientSchema, updatePatientSchema, querySchema } = require('./patient.validation');

const router = express.Router();

// All routes require authentication
router.use(authenticateToken);

// Get patient statistics (accessible by all authenticated users)
router.get('/stats', patientController.getPatientStats);

// Get all patients with filtering and pagination
router.get('/', validateQuery(querySchema), patientController.getPatients);

// Get patient by ID
router.get('/:id', patientController.getPatientById);

// Create patient (only doctors and admins)
router.post('/', authorizeRoles('doctor', 'admin'), validate(createPatientSchema), patientController.createPatient);

// Update patient (only doctors and admins)
router.put('/:id', authorizeRoles('doctor', 'admin'), validate(updatePatientSchema), patientController.updatePatient);

// Soft delete patient (only admins)
router.delete('/:id', authorizeRoles('admin'), patientController.deletePatient);

// Permanently delete patient (only admins)
router.delete('/:id/permanent', authorizeRoles('admin'), patientController.permanentlyDeletePatient);

module.exports = router;