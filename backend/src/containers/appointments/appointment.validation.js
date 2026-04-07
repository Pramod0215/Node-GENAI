const Joi = require('joi');

// Create appointment validation schema
const createAppointmentSchema = Joi.object({
  patientId: Joi.string()
    .regex(/^[0-9a-fA-F]{24}$/)
    .required()
    .messages({
      'string.pattern.base': 'Please provide a valid patient ID',
      'string.empty': 'Patient ID is required'
    }),

  doctorId: Joi.string()
    .regex(/^[0-9a-fA-F]{24}$/)
    .required()
    .messages({
      'string.pattern.base': 'Please provide a valid doctor ID',
      'string.empty': 'Doctor ID is required'
    }),

  appointmentDate: Joi.date()
    .min('now')
    .required()
    .messages({
      'date.base': 'Please provide a valid appointment date',
      'date.min': 'Appointment date must be in the future',
      'any.required': 'Appointment date is required'
    }),

  appointmentTime: Joi.string()
    .pattern(/^([0-1]?[0-9]|2[0-3]):[0-5][0-9]$/)
    .required()
    .messages({
      'string.pattern.base': 'Please provide a valid time in HH:MM format (24-hour)',
      'string.empty': 'Appointment time is required'
    }),

  reason: Joi.string()
    .min(5)
    .max(500)
    .required()
    .messages({
      'string.empty': 'Appointment reason is required',
      'string.min': 'Reason must be at least 5 characters',
      'string.max': 'Reason cannot exceed 500 characters'
    }),

  duration: Joi.number()
    .integer()
    .min(15)
    .max(120)
    .default(30)
    .messages({
      'number.min': 'Duration must be at least 15 minutes',
      'number.max': 'Duration cannot exceed 120 minutes'
    }),

  notes: Joi.string()
    .max(1000)
    .optional()
    .messages({
      'string.max': 'Notes cannot exceed 1000 characters'
    })
});

// Update appointment validation schema
const updateAppointmentSchema = Joi.object({
  appointmentDate: Joi.date()
    .min('now')
    .optional()
    .messages({
      'date.base': 'Please provide a valid appointment date',
      'date.min': 'Appointment date must be in the future'
    }),

  appointmentTime: Joi.string()
    .pattern(/^([0-1]?[0-9]|2[0-3]):[0-5][0-9]$/)
    .optional()
    .messages({
      'string.pattern.base': 'Please provide a valid time in HH:MM format (24-hour)'
    }),

  reason: Joi.string()
    .min(5)
    .max(500)
    .optional()
    .messages({
      'string.min': 'Reason must be at least 5 characters',
      'string.max': 'Reason cannot exceed 500 characters'
    }),

  status: Joi.string()
    .valid('scheduled', 'confirmed', 'completed', 'cancelled', 'no-show')
    .optional()
    .messages({
      'any.only': 'Status must be one of: scheduled, confirmed, completed, cancelled, no-show'
    }),

  duration: Joi.number()
    .integer()
    .min(15)
    .max(120)
    .optional()
    .messages({
      'number.min': 'Duration must be at least 15 minutes',
      'number.max': 'Duration cannot exceed 120 minutes'
    }),

  notes: Joi.string()
    .max(1000)
    .optional()
    .messages({
      'string.max': 'Notes cannot exceed 1000 characters'
    })
});

// Cancel appointment validation schema
const cancelAppointmentSchema = Joi.object({
  cancellationReason: Joi.string()
    .min(5)
    .max(500)
    .required()
    .messages({
      'string.empty': 'Cancellation reason is required',
      'string.min': 'Cancellation reason must be at least 5 characters',
      'string.max': 'Cancellation reason cannot exceed 500 characters'
    })
});

// Query parameters validation schema
const querySchema = Joi.object({
  page: Joi.number().integer().min(1).default(1),
  limit: Joi.number().integer().min(1).max(100).default(10),
  patientId: Joi.string().regex(/^[0-9a-fA-F]{24}$/).optional(),
  doctorId: Joi.string().regex(/^[0-9a-fA-F]{24}$/).optional(),
  status: Joi.string().valid('scheduled', 'confirmed', 'completed', 'cancelled', 'no-show').optional(),
  date: Joi.date().optional(),
  startDate: Joi.date().optional(),
  endDate: Joi.date().when('startDate', {
    is: Joi.exist(),
    then: Joi.date().min(Joi.ref('startDate')).required(),
    otherwise: Joi.optional()
  }).messages({
    'date.min': 'End date must be after start date'
  })
});

// Validation middleware
const validate = (schema) => {
  return (req, res, next) => {
    const { error } = schema.validate(req.body, { abortEarly: false });

    if (error) {
      const errors = error.details.map(detail => detail.message);
      return res.status(400).json({
        success: false,
        message: 'Validation failed',
        errors
      });
    }

    next();
  };
};

// Query validation middleware
const validateQuery = (schema) => {
  return (req, res, next) => {
    const { error } = schema.validate(req.query, { abortEarly: false });

    if (error) {
      const errors = error.details.map(detail => detail.message);
      return res.status(400).json({
        success: false,
        message: 'Query validation failed',
        errors
      });
    }

    next();
  };
};

// Params validation middleware
const validateParams = (schema) => {
  return (req, res, next) => {
    const { error } = schema.validate(req.params, { abortEarly: false });

    if (error) {
      const errors = error.details.map(detail => detail.message);
      return res.status(400).json({
        success: false,
        message: 'Parameter validation failed',
        errors
      });
    }

    next();
  };
};

module.exports = {
  createAppointmentSchema,
  updateAppointmentSchema,
  cancelAppointmentSchema,
  querySchema,
  validate,
  validateQuery,
  validateParams
};