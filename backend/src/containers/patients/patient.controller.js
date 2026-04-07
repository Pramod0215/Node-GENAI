const patientService = require('./patient.service');
const ApiResponse = require('../../utils/apiResponse');
const logger = require('../../utils/logger');

class PatientController {
  // Create patient
  async createPatient(req, res, next) {
    try {
      const patientData = req.body;
      const createdBy = req.user.userId;

      const patient = await patientService.createPatient(patientData, createdBy);

      res.status(201).json(
        ApiResponse.created('Patient created successfully', patient)
      );
    } catch (error) {
      logger.error('Create patient controller error:', error.message);
      next(error);
    }
  }

  // Get all patients
  async getPatients(req, res, next) {
    try {
      const { page = 1, limit = 10, search, gender, bloodType, isActive } = req.query;

      const result = await patientService.getPatients(
        { search, gender, bloodType, isActive },
        parseInt(page),
        parseInt(limit)
      );

      res.json(
        ApiResponse.success('Patients retrieved successfully', result)
      );
    } catch (error) {
      logger.error('Get patients controller error:', error.message);
      next(error);
    }
  }

  // Get patient by ID
  async getPatientById(req, res, next) {
    try {
      const { id } = req.params;

      const patient = await patientService.getPatientById(id);

      res.json(
        ApiResponse.success('Patient retrieved successfully', patient)
      );
    } catch (error) {
      logger.error('Get patient by ID controller error:', error.message);
      next(error);
    }
  }

  // Update patient
  async updatePatient(req, res, next) {
    try {
      const { id } = req.params;
      const updateData = req.body;

      const patient = await patientService.updatePatient(id, updateData);

      res.json(
        ApiResponse.updated('Patient updated successfully', patient)
      );
    } catch (error) {
      logger.error('Update patient controller error:', error.message);
      next(error);
    }
  }

  // Delete patient (soft delete)
  async deletePatient(req, res, next) {
    try {
      const { id } = req.params;

      const result = await patientService.deletePatient(id);

      res.json(
        ApiResponse.deleted(result.message)
      );
    } catch (error) {
      logger.error('Delete patient controller error:', error.message);
      next(error);
    }
  }

  // Permanently delete patient
  async permanentlyDeletePatient(req, res, next) {
    try {
      const { id } = req.params;

      const result = await patientService.permanentlyDeletePatient(id);

      res.json(
        ApiResponse.deleted(result.message)
      );
    } catch (error) {
      logger.error('Permanent delete patient controller error:', error.message);
      next(error);
    }
  }

  // Get patient statistics
  async getPatientStats(req, res, next) {
    try {
      const stats = await patientService.getPatientStats();

      res.json(
        ApiResponse.success('Patient statistics retrieved successfully', stats)
      );
    } catch (error) {
      logger.error('Get patient stats controller error:', error.message);
      next(error);
    }
  }
}

module.exports = new PatientController();