const Joi = require('joi');

// Invoice item validation schema
const invoiceItemSchema = Joi.object({
  description: Joi.string()
    .min(1)
    .max(200)
    .required()
    .messages({
      'string.empty': 'Item description is required',
      'string.min': 'Description must be at least 1 character',
      'string.max': 'Description cannot exceed 200 characters'
    }),

  quantity: Joi.number()
    .integer()
    .min(1)
    .required()
    .messages({
      'number.min': 'Quantity must be at least 1',
      'any.required': 'Quantity is required'
    }),

  rate: Joi.number()
    .min(0)
    .required()
    .messages({
      'number.min': 'Rate cannot be negative',
      'any.required': 'Rate is required'
    }),

  total: Joi.number()
    .min(0)
    .required()
    .messages({
      'number.min': 'Total cannot be negative',
      'any.required': 'Total is required'
    })
});

// Create invoice validation schema
const createInvoiceSchema = Joi.object({
  patientId: Joi.string()
    .regex(/^[0-9a-fA-F]{24}$/)
    .required()
    .messages({
      'string.pattern.base': 'Please provide a valid patient ID',
      'string.empty': 'Patient ID is required'
    }),

  appointmentId: Joi.string()
    .regex(/^[0-9a-fA-F]{24}$/)
    .required()
    .messages({
      'string.pattern.base': 'Please provide a valid appointment ID',
      'string.empty': 'Appointment ID is required'
    }),

  amount: Joi.number()
    .min(0)
    .required()
    .messages({
      'number.min': 'Amount cannot be negative',
      'any.required': 'Amount is required'
    }),

  description: Joi.string()
    .min(5)
    .max(500)
    .required()
    .messages({
      'string.empty': 'Invoice description is required',
      'string.min': 'Description must be at least 5 characters',
      'string.max': 'Description cannot exceed 500 characters'
    }),

  dueDate: Joi.date()
    .min('now')
    .optional()
    .messages({
      'date.base': 'Please provide a valid due date',
      'date.min': 'Due date must be in the future'
    }),

  items: Joi.array()
    .items(invoiceItemSchema)
    .min(1)
    .optional()
    .messages({
      'array.min': 'At least one item is required'
    }),

  taxAmount: Joi.number()
    .min(0)
    .default(0)
    .messages({
      'number.min': 'Tax amount cannot be negative'
    }),

  discountAmount: Joi.number()
    .min(0)
    .default(0)
    .messages({
      'number.min': 'Discount amount cannot be negative'
    }),

  notes: Joi.string()
    .max(1000)
    .optional()
    .messages({
      'string.max': 'Notes cannot exceed 1000 characters'
    })
});

// Update invoice validation schema
const updateInvoiceSchema = Joi.object({
  amount: Joi.number()
    .min(0)
    .optional()
    .messages({
      'number.min': 'Amount cannot be negative'
    }),

  description: Joi.string()
    .min(5)
    .max(500)
    .optional()
    .messages({
      'string.min': 'Description must be at least 5 characters',
      'string.max': 'Description cannot exceed 500 characters'
    }),

  dueDate: Joi.date()
    .min('now')
    .optional()
    .messages({
      'date.base': 'Please provide a valid due date',
      'date.min': 'Due date must be in the future'
    }),

  items: Joi.array()
    .items(invoiceItemSchema)
    .optional(),

  taxAmount: Joi.number()
    .min(0)
    .optional()
    .messages({
      'number.min': 'Tax amount cannot be negative'
    }),

  discountAmount: Joi.number()
    .min(0)
    .optional()
    .messages({
      'number.min': 'Discount amount cannot be negative'
    }),

  notes: Joi.string()
    .max(1000)
    .optional()
    .messages({
      'string.max': 'Notes cannot exceed 1000 characters'
    })
});

// Mark as paid validation schema
const markAsPaidSchema = Joi.object({
  paymentMethod: Joi.string()
    .valid('cash', 'card', 'bank_transfer', 'insurance', 'other')
    .required()
    .messages({
      'any.only': 'Payment method must be one of: cash, card, bank_transfer, insurance, other',
      'any.required': 'Payment method is required'
    })
});

// Query parameters validation schema
const querySchema = Joi.object({
  page: Joi.number().integer().min(1).default(1),
  limit: Joi.number().integer().min(1).max(100).default(10),
  patientId: Joi.string().regex(/^[0-9a-fA-F]{24}$/).optional(),
  appointmentId: Joi.string().regex(/^[0-9a-fA-F]{24}$/).optional(),
  paymentStatus: Joi.string().valid('pending', 'paid', 'overdue', 'cancelled').optional(),
  startDate: Joi.date().optional(),
  endDate: Joi.date().when('startDate', {
    is: Joi.exist(),
    then: Joi.date().min(Joi.ref('startDate')).required(),
    otherwise: Joi.optional()
  }).messages({
    'date.min': 'End date must be after start date'
  }),
  overdue: Joi.string().valid('true', 'false').optional()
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
  createInvoiceSchema,
  updateInvoiceSchema,
  markAsPaidSchema,
  querySchema,
  validate,
  validateQuery
};