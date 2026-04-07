const Patient = require('./patient.model');
const logger = require('../../utils/logger');

class PatientService {
  // Create a new patient
  async createPatient(patientData, createdBy) {
    try {
      const patient = await Patient.create({
        ...patientData,
        createdBy
      });

      logger.info(`New patient created: ${patient.firstName} ${patient.lastName}`);

      return patient;
    } catch (error) {
      logger.error('Create patient error:', error.message);
      throw error;
    }
  }

  // Get all patients with pagination and filtering
  async getPatients(query = {}, page = 1, limit = 10) {
    try {
      const skip = (page - 1) * limit;

      // Build filter object
      const filter = {};

      if (query.search) {
        filter.$or = [
          { firstName: { $regex: query.search, $options: 'i' } },
          { lastName: { $regex: query.search, $options: 'i' } },
          { email: { $regex: query.search, $options: 'i' } },
          { phone: { $regex: query.search, $options: 'i' } }
        ];
      }

      if (query.gender) {
        filter.gender = query.gender;
      }

      if (query.bloodType) {
        filter.bloodType = query.bloodType;
      }

      if (query.isActive !== undefined) {
        filter.isActive = query.isActive === 'true';
      }

      const patients = await Patient.find(filter)
        .populate('createdBy', 'firstName lastName email')
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(limit);

      const total = await Patient.countDocuments(filter);

      return {
        patients,
        pagination: {
          page,
          limit,
          total,
          pages: Math.ceil(total / limit)
        }
      };
    } catch (error) {
      logger.error('Get patients error:', error.message);
      throw error;
    }
  }

  // Get patient by ID
  async getPatientById(patientId) {
    try {
      const patient = await Patient.findById(patientId)
        .populate('createdBy', 'firstName lastName email');

      if (!patient) {
        throw new Error('Patient not found');
      }

      return patient;
    } catch (error) {
      logger.error('Get patient by ID error:', error.message);
      throw error;
    }
  }

  // Update patient
  async updatePatient(patientId, updateData) {
    try {
      const patient = await Patient.findByIdAndUpdate(
        patientId,
        updateData,
        { new: true, runValidators: true }
      ).populate('createdBy', 'firstName lastName email');

      if (!patient) {
        throw new Error('Patient not found');
      }

      logger.info(`Patient updated: ${patient.firstName} ${patient.lastName}`);

      return patient;
    } catch (error) {
      logger.error('Update patient error:', error.message);
      throw error;
    }
  }

  // Delete patient (soft delete)
  async deletePatient(patientId) {
    try {
      const patient = await Patient.findByIdAndUpdate(
        patientId,
        { isActive: false },
        { new: true }
      );

      if (!patient) {
        throw new Error('Patient not found');
      }

      logger.info(`Patient deactivated: ${patient.firstName} ${patient.lastName}`);

      return { message: 'Patient deactivated successfully' };
    } catch (error) {
      logger.error('Delete patient error:', error.message);
      throw error;
    }
  }

  // Permanently delete patient
  async permanentlyDeletePatient(patientId) {
    try {
      const patient = await Patient.findByIdAndDelete(patientId);

      if (!patient) {
        throw new Error('Patient not found');
      }

      logger.info(`Patient permanently deleted: ${patient.firstName} ${patient.lastName}`);

      return { message: 'Patient permanently deleted successfully' };
    } catch (error) {
      logger.error('Permanent delete patient error:', error.message);
      throw error;
    }
  }

  // Get patient statistics
  async getPatientStats() {
    try {
      const stats = await Patient.aggregate([
        {
          $group: {
            _id: null,
            totalPatients: { $sum: 1 },
            activePatients: {
              $sum: { $cond: [{ $eq: ['$isActive', true] }, 1, 0] }
            },
            malePatients: {
              $sum: { $cond: [{ $eq: ['$gender', 'male'] }, 1, 0] }
            },
            femalePatients: {
              $sum: { $cond: [{ $eq: ['$gender', 'female'] }, 1, 0] }
            }
          }
        }
      ]);

      return stats[0] || {
        totalPatients: 0,
        activePatients: 0,
        malePatients: 0,
        femalePatients: 0
      };
    } catch (error) {
      logger.error('Get patient stats error:', error.message);
      throw error;
    }
  }
}

module.exports = new PatientService();