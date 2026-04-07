const mongoose = require('mongoose');

const appointmentSchema = new mongoose.Schema({
  patientId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Patient',
    required: [true, 'Patient ID is required']
  },
  doctorId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: [true, 'Doctor ID is required']
  },
  appointmentDate: {
    type: Date,
    required: [true, 'Appointment date is required']
  },
  appointmentTime: {
    type: String,
    required: [true, 'Appointment time is required'],
    validate: {
      validator: function(time) {
        return /^([0-1]?[0-9]|2[0-3]):[0-5][0-9]$/.test(time);
      },
      message: 'Please provide a valid time in HH:MM format'
    }
  },
  reason: {
    type: String,
    required: [true, 'Appointment reason is required'],
    trim: true,
    maxlength: [500, 'Reason cannot exceed 500 characters']
  },
  status: {
    type: String,
    enum: ['scheduled', 'confirmed', 'completed', 'cancelled', 'no-show'],
    default: 'scheduled'
  },
  notes: {
    type: String,
    trim: true,
    maxlength: [1000, 'Notes cannot exceed 1000 characters']
  },
  duration: {
    type: Number,
    default: 30, // minutes
    min: [15, 'Duration must be at least 15 minutes'],
    max: [120, 'Duration cannot exceed 120 minutes']
  },
  createdBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  cancelledAt: {
    type: Date
  },
  cancelledBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  },
  cancellationReason: {
    type: String,
    trim: true
  }
}, {
  timestamps: true
});

// Indexes for better query performance
appointmentSchema.index({ patientId: 1 });
appointmentSchema.index({ doctorId: 1 });
appointmentSchema.index({ appointmentDate: 1 });
appointmentSchema.index({ status: 1 });
appointmentSchema.index({ createdBy: 1 });
appointmentSchema.index({ patientId: 1, appointmentDate: 1 });
appointmentSchema.index({ doctorId: 1, appointmentDate: 1, appointmentTime: 1 });

// Compound index to prevent double booking
appointmentSchema.index(
  { doctorId: 1, appointmentDate: 1, appointmentTime: 1 },
  { unique: true, partialFilterExpression: { status: { $ne: 'cancelled' } } }
);

// Virtual for formatted date and time
appointmentSchema.virtual('formattedDateTime').get(function() {
  const date = new Date(this.appointmentDate);
  const time = this.appointmentTime;
  return `${date.toISOString().split('T')[0]} ${time}`;
});

// Virtual for end time
appointmentSchema.virtual('endTime').get(function() {
  const [hours, minutes] = this.appointmentTime.split(':').map(Number);
  const startDate = new Date();
  startDate.setHours(hours, minutes, 0, 0);

  const endDate = new Date(startDate.getTime() + this.duration * 60000);
  return endDate.toTimeString().slice(0, 5);
});

// Ensure virtual fields are serialized
appointmentSchema.set('toJSON', { virtuals: true });
appointmentSchema.set('toObject', { virtuals: true });

// Pre-save middleware to validate appointment time doesn't conflict
appointmentSchema.pre('save', async function(next) {
  if (this.isNew || this.isModified('appointmentDate') || this.isModified('appointmentTime') || this.isModified('duration')) {
    try {
      // Calculate end time
      const [hours, minutes] = this.appointmentTime.split(':').map(Number);
      const startDate = new Date(this.appointmentDate);
      startDate.setHours(hours, minutes, 0, 0);

      const endDate = new Date(startDate.getTime() + this.duration * 60000);

      // Check for conflicts
      const conflict = await mongoose.model('Appointment').findOne({
        doctorId: this.doctorId,
        appointmentDate: this.appointmentDate,
        status: { $ne: 'cancelled' },
        _id: { $ne: this._id }, // Exclude current appointment if updating
        $or: [
          {
            appointmentTime: {
              $gte: this.appointmentTime,
              $lt: endDate.toTimeString().slice(0, 5)
            }
          },
          {
            $expr: {
              $and: [
                { $lt: ['$appointmentTime', this.appointmentTime] },
                {
                  $gt: [
                    {
                      $dateAdd: {
                        startDate: {
                          $dateFromString: {
                            dateString: { $concat: ['$appointmentDate', 'T', '$appointmentTime', ':00'] }
                          }
                        },
                        unit: 'minute',
                        amount: '$duration'
                      }
                    },
                    startDate
                  ]
                }
              ]
            }
          }
        ]
      });

      if (conflict) {
        return next(new Error('Appointment time conflicts with existing appointment'));
      }

      next();
    } catch (error) {
      next(error);
    }
  } else {
    next();
  }
});

module.exports = mongoose.model('Appointment', appointmentSchema);