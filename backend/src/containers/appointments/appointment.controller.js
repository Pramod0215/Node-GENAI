const appointmentService = require('./appointment.service');
const ApiResponse = require('../../utils/apiResponse');
const logger = require('../../utils/logger');

class AppointmentController {
  // Create appointment
  async createAppointment(req, res, next) {
    try {
      const appointmentData = req.body;
      const createdBy = req.user.userId;

      const appointment = await appointmentService.createAppointment(appointmentData, createdBy);

      res.status(201).json(
        ApiResponse.created('Appointment created successfully', appointment)
      );
    } catch (error) {
      logger.error('Create appointment controller error:', error.message);
      next(error);
    }
  }

  // Get all appointments
  async getAppointments(req, res, next) {
    try {
      const { page = 1, limit = 10, patientId, doctorId, status, date, startDate, endDate } = req.query;

      const result = await appointmentService.getAppointments(
        { patientId, doctorId, status, date, startDate, endDate },
        parseInt(page),
        parseInt(limit)
      );

      res.json(
        ApiResponse.success('Appointments retrieved successfully', result)
      );
    } catch (error) {
      logger.error('Get appointments controller error:', error.message);
      next(error);
    }
  }

  // Get appointment by ID
  async getAppointmentById(req, res, next) {
    try {
      const { id } = req.params;

      const appointment = await appointmentService.getAppointmentById(id);

      res.json(
        ApiResponse.success('Appointment retrieved successfully', appointment)
      );
    } catch (error) {
      logger.error('Get appointment by ID controller error:', error.message);
      next(error);
    }
  }

  // Update appointment
  async updateAppointment(req, res, next) {
    try {
      const { id } = req.params;
      const updateData = req.body;

      const appointment = await appointmentService.updateAppointment(id, updateData, req.user.userId);

      res.json(
        ApiResponse.updated('Appointment updated successfully', appointment)
      );
    } catch (error) {
      logger.error('Update appointment controller error:', error.message);
      next(error);
    }
  }

  // Cancel appointment
  async cancelAppointment(req, res, next) {
    try {
      const { id } = req.params;
      const { cancellationReason } = req.body;

      const appointment = await appointmentService.cancelAppointment(id, cancellationReason, req.user.userId);

      res.json(
        ApiResponse.success('Appointment cancelled successfully', appointment)
      );
    } catch (error) {
      logger.error('Cancel appointment controller error:', error.message);
      next(error);
    }
  }

  // Get available time slots
  async getAvailableSlots(req, res, next) {
    try {
      const { doctorId, date } = req.params;

      if (!doctorId || !date) {
        return res.status(400).json(
          ApiResponse.error('Doctor ID and date are required')
        );
      }

      const slots = await appointmentService.getAvailableSlots(doctorId, date);

      res.json(
        ApiResponse.success('Available slots retrieved successfully', slots)
      );
    } catch (error) {
      logger.error('Get available slots controller error:', error.message);
      next(error);
    }
  }

  // Get appointment statistics
  async getAppointmentStats(req, res, next) {
    try {
      const stats = await appointmentService.getAppointmentStats();

      res.json(
        ApiResponse.success('Appointment statistics retrieved successfully', stats)
      );
    } catch (error) {
      logger.error('Get appointment stats controller error:', error.message);
      next(error);
    }
  }
}

module.exports = new AppointmentController();