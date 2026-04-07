const Joi = require('joi');

// Create patient validation schema
const createPatientSchema = Joi.object({
  firstName: Joi.string()
    .min(2)
    .max(50)
    .required()
    .messages({
      'string.empty': 'First name is required',
      'string.min': 'First name must be at least 2 characters',
      'string.max': 'First name cannot exceed 50 characters'
    }),

  lastName: Joi.string()
    .min(2)
    .max(50)
    .required()
    .messages({
      'string.empty': 'Last name is required',
      'string.min': 'Last name must be at least 2 characters',
      'string.max': 'Last name cannot exceed 50 characters'
    }),

  email: Joi.string()
    .email()
    .required()
    .messages({
      'string.email': 'Please provide a valid email address',
      'string.empty': 'Email is required'
    }),

  phone: Joi.string()
    .pattern(/^[0-9+\-\s()]+$/)
    .required()
    .messages({
      'string.pattern.base': 'Please provide a valid phone number',
      'string.empty': 'Phone number is required'
    }),

  dateOfBirth: Joi.date()
    .required()
    .messages({
      'date.base': 'Please provide a valid date of birth',
      'any.required': 'Date of birth is required'
    }),

  gender: Joi.string()
    .valid('male', 'female', 'other')
    .required()
    .messages({
      'any.only': 'Gender must be male, female, or other',
      'any.required': 'Gender is required'
    }),

  bloodType: Joi.string()
    .valid('A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-')
    .optional(),

  address: Joi.string()
    .min(5)
    .required()
    .messages({
      'string.empty': 'Address is required',
      'string.min': 'Address must be at least 5 characters'
    }),

  city: Joi.string()
    .min(2)
    .required()
    .messages({
      'string.empty': 'City is required',
      'string.min': 'City must be at least 2 characters'
    }),

  state: Joi.string()
    .min(2)
    .required()
    .messages({
      'string.empty': 'State is required',
      'string.min': 'State must be at least 2 characters'
    }),

  zipCode: Joi.string()
    .pattern(/^[0-9]{5}(-[0-9]{4})?$/)
    .required()
    .messages({
      'string.pattern.base': 'Please provide a valid zip code',
      'string.empty': 'Zip code is required'
    }),

  emergencyContact: Joi.object({
    name: Joi.string().min(2).optional(),
    phone: Joi.string().pattern(/^[0-9+\-\s()]+$/).optional(),
    relationship: Joi.string().min(2).optional()
  }).optional(),

  medicalHistory: Joi.array()
    .items(Joi.string().min(2))
    .optional(),

  allergies: Joi.array()
    .items(Joi.string().min(2))
    .optional()
});

// Update patient validation schema
const updatePatientSchema = Joi.object({
  firstName: Joi.string()
    .min(2)
    .max(50)
    .optional()
    .messages({
      'string.min': 'First name must be at least 2 characters',
      'string.max': 'First name cannot exceed 50 characters'
    }),

  lastName: Joi.string()
    .min(2)
    .max(50)
    .optional()
    .messages({
      'string.min': 'Last name must be at least 2 characters',
      'string.max': 'Last name cannot exceed 50 characters'
    }),

  email: Joi.string()
    .email()
    .optional()
    .messages({
      'string.email': 'Please provide a valid email address'
    }),

  phone: Joi.string()
    .pattern(/^[0-9+\-\s()]+$/)
    .optional()
    .messages({
      'string.pattern.base': 'Please provide a valid phone number'
    }),

  dateOfBirth: Joi.date()
    .optional()
    .messages({
      'date.base': 'Please provide a valid date of birth'
    }),

  gender: Joi.string()
    .valid('male', 'female', 'other')
    .optional()
    .messages({
      'any.only': 'Gender must be male, female, or other'
    }),

  bloodType: Joi.string()
    .valid('A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-')
    .optional(),

  address: Joi.string()
    .min(5)
    .optional()
    .messages({
      'string.min': 'Address must be at least 5 characters'
    }),

  city: Joi.string()
    .min(2)
    .optional()
    .messages({
      'string.min': 'City must be at least 2 characters'
    }),

  state: Joi.string()
    .min(2)
    .optional()
    .messages({
      'string.min': 'State must be at least 2 characters'
    }),

  zipCode: Joi.string()
    .pattern(/^[0-9]{5}(-[0-9]{4})?$/)
    .optional()
    .messages({
      'string.pattern.base': 'Please provide a valid zip code'
    }),

  emergencyContact: Joi.object({
    name: Joi.string().min(2).optional(),
    phone: Joi.string().pattern(/^[0-9+\-\s()]+$/).optional(),
    relationship: Joi.string().min(2).optional()
  }).optional(),

  medicalHistory: Joi.array()
    .items(Joi.string().min(2))
    .optional(),

  allergies: Joi.array()
    .items(Joi.string().min(2))
    .optional(),

  isActive: Joi.boolean().optional()
});

// Query parameters validation schema
const querySchema = Joi.object({
  page: Joi.number().integer().min(1).default(1),
  limit: Joi.number().integer().min(1).max(100).default(10),
  search: Joi.string().min(1).optional(),
  gender: Joi.string().valid('male', 'female', 'other').optional(),
  bloodType: Joi.string().valid('A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-').optional(),
  isActive: Joi.string().valid('true', 'false').optional()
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

module.exports = {
  createPatientSchema,
  updatePatientSchema,
  querySchema,
  validate,
  validateQuery
};