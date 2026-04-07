const Appointment = require('./appointment.model');
const User = require('../auth/auth.model');
const Patient = require('../patients/patient.model');
const logger = require('../../utils/logger');

class AppointmentService {
  // Create a new appointment
  async createAppointment(appointmentData, createdBy) {
    try {
      // Validate doctor exists and is a doctor
      const doctor = await User.findById(appointmentData.doctorId);
      if (!doctor || doctor.role !== 'doctor') {
        throw new Error('Invalid doctor ID');
      }

      // Validate patient exists
      const patient = await Patient.findById(appointmentData.patientId);
      if (!patient) {
        throw new Error('Invalid patient ID');
      }

      // Check if appointment time is in the future
      const appointmentDateTime = new Date(`${appointmentData.appointmentDate}T${appointmentData.appointmentTime}`);
      if (appointmentDateTime <= new Date()) {
        throw new Error('Appointment must be scheduled for a future date and time');
      }

      const appointment = await Appointment.create({
        ...appointmentData,
        createdBy
      });

      await appointment.populate([
        { path: 'patientId', select: 'firstName lastName email phone' },
        { path: 'doctorId', select: 'firstName lastName email' },
        { path: 'createdBy', select: 'firstName lastName' }
      ]);

      logger.info(`New appointment created for patient: ${patient.firstName} ${patient.lastName}`);

      return appointment;
    } catch (error) {
      logger.error('Create appointment error:', error.message);
      throw error;
    }
  }

  // Get all appointments with filtering and pagination
  async getAppointments(query = {}, page = 1, limit = 10) {
    try {
      const skip = (page - 1) * limit;

      // Build filter object
      const filter = {};

      if (query.patientId) {
        filter.patientId = query.patientId;
      }

      if (query.doctorId) {
        filter.doctorId = query.doctorId;
      }

      if (query.status) {
        filter.status = query.status;
      }

      if (query.date) {
        const startDate = new Date(query.date);
        const endDate = new Date(query.date);
        endDate.setDate(endDate.getDate() + 1);
        filter.appointmentDate = { $gte: startDate, $lt: endDate };
      }

      if (query.startDate && query.endDate) {
        filter.appointmentDate = {
          $gte: new Date(query.startDate),
          $lte: new Date(query.endDate)
        };
      }

      const appointments = await Appointment.find(filter)
        .populate('patientId', 'firstName lastName email phone dateOfBirth')
        .populate('doctorId', 'firstName lastName email')
        .populate('createdBy', 'firstName lastName')
        .populate('cancelledBy', 'firstName lastName')
        .sort({ appointmentDate: 1, appointmentTime: 1 })
        .skip(skip)
        .limit(limit);

      const total = await Appointment.countDocuments(filter);

      return {
        appointments,
        pagination: {
          page,
          limit,
          total,
          pages: Math.ceil(total / limit)
        }
      };
    } catch (error) {
      logger.error('Get appointments error:', error.message);
      throw error;
    }
  }

  // Get appointment by ID
  async getAppointmentById(appointmentId) {
    try {
      const appointment = await Appointment.findById(appointmentId)
        .populate('patientId', 'firstName lastName email phone dateOfBirth gender')
        .populate('doctorId', 'firstName lastName email')
        .populate('createdBy', 'firstName lastName')
        .populate('cancelledBy', 'firstName lastName');

      if (!appointment) {
        throw new Error('Appointment not found');
      }

      return appointment;
    } catch (error) {
      logger.error('Get appointment by ID error:', error.message);
      throw error;
    }
  }

  // Update appointment
  async updateAppointment(appointmentId, updateData, updatedBy) {
    try {
      const appointment = await Appointment.findByIdAndUpdate(
        appointmentId,
        updateData,
        { new: true, runValidators: true }
      ).populate([
        { path: 'patientId', select: 'firstName lastName email phone' },
        { path: 'doctorId', select: 'firstName lastName email' },
        { path: 'createdBy', select: 'firstName lastName' }
      ]);

      if (!appointment) {
        throw new Error('Appointment not found');
      }

      logger.info(`Appointment updated: ${appointment._id}`);

      return appointment;
    } catch (error) {
      logger.error('Update appointment error:', error.message);
      throw error;
    }
  }

  // Cancel appointment
  async cancelAppointment(appointmentId, cancellationReason, cancelledBy) {
    try {
      const appointment = await Appointment.findById(appointmentId);

      if (!appointment) {
        throw new Error('Appointment not found');
      }

      if (appointment.status === 'cancelled') {
        throw new Error('Appointment is already cancelled');
      }

      if (appointment.status === 'completed') {
        throw new Error('Cannot cancel a completed appointment');
      }

      // Check if appointment is in the future
      const appointmentDateTime = new Date(`${appointment.appointmentDate}T${appointment.appointmentTime}`);
      const now = new Date();

      if (appointmentDateTime <= now) {
        throw new Error('Cannot cancel past appointments');
      }

      appointment.status = 'cancelled';
      appointment.cancelledAt = new Date();
      appointment.cancelledBy = cancelledBy;
      appointment.cancellationReason = cancellationReason;

      await appointment.save();

      await appointment.populate([
        { path: 'patientId', select: 'firstName lastName email phone' },
        { path: 'doctorId', select: 'firstName lastName email' },
        { path: 'cancelledBy', select: 'firstName lastName' }
      ]);

      logger.info(`Appointment cancelled: ${appointment._id}`);

      return appointment;
    } catch (error) {
      logger.error('Cancel appointment error:', error.message);
      throw error;
    }
  }

  // Get available time slots for a doctor on a specific date
  async getAvailableSlots(doctorId, date) {
    try {
      const appointmentDate = new Date(date);

      // Get doctor's existing appointments for the date
      const existingAppointments = await Appointment.find({
        doctorId,
        appointmentDate,
        status: { $ne: 'cancelled' }
      }).select('appointmentTime duration');

      // Generate time slots (assuming 9 AM to 5 PM, 30-minute slots)
      const slots = [];
      const startHour = 9;
      const endHour = 17;
      const slotDuration = 30; // minutes

      for (let hour = startHour; hour < endHour; hour++) {
        for (let minute = 0; minute < 60; minute += slotDuration) {
          const timeString = `${hour.toString().padStart(2, '0')}:${minute.toString().padStart(2, '0')}`;

          // Check if this slot conflicts with existing appointments
          const isAvailable = !existingAppointments.some(appointment => {
            const [apptHour, apptMinute] = appointment.appointmentTime.split(':').map(Number);
            const apptStart = apptHour * 60 + apptMinute;
            const apptEnd = apptStart + appointment.duration;

            const slotStart = hour * 60 + minute;
            const slotEnd = slotStart + slotDuration;

            return (slotStart < apptEnd && slotEnd > apptStart);
          });

          slots.push({
            time: timeString,
            isAvailable
          });
        }
      }

      return slots;
    } catch (error) {
      logger.error('Get available slots error:', error.message);
      throw error;
    }
  }

  // Get appointment statistics
  async getAppointmentStats() {
    try {
      const stats = await Appointment.aggregate([
        {
          $group: {
            _id: '$status',
            count: { $sum: 1 }
          }
        }
      ]);

      const result = {
        total: 0,
        scheduled: 0,
        confirmed: 0,
        completed: 0,
        cancelled: 0,
        noShow: 0
      };

      stats.forEach(stat => {
        result[stat._id] = stat.count;
        result.total += stat.count;
      });

      return result;
    } catch (error) {
      logger.error('Get appointment stats error:', error.message);
      throw error;
    }
  }
}

module.exports = new AppointmentService();