const Invoice = require('./billing.model');
const Appointment = require('../appointments/appointment.model');
const Patient = require('../patients/patient.model');
const logger = require('../../utils/logger');

class BillingService {
  // Create a new invoice
  async createInvoice(invoiceData, createdBy) {
    try {
      // Validate appointment exists and is completed
      const appointment = await Appointment.findById(invoiceData.appointmentId);
      if (!appointment) {
        throw new Error('Appointment not found');
      }

      if (appointment.status !== 'completed') {
        throw new Error('Can only create invoices for completed appointments');
      }

      // Validate patient exists
      const patient = await Patient.findById(invoiceData.patientId);
      if (!patient) {
        throw new Error('Patient not found');
      }

      // Check if invoice already exists for this appointment
      const existingInvoice = await Invoice.findOne({ appointmentId: invoiceData.appointmentId });
      if (existingInvoice) {
        throw new Error('Invoice already exists for this appointment');
      }

      // Set due date if not provided (30 days from issue date)
      if (!invoiceData.dueDate) {
        const dueDate = new Date();
        dueDate.setDate(dueDate.getDate() + 30);
        invoiceData.dueDate = dueDate;
      }

      const invoice = await Invoice.create({
        ...invoiceData,
        createdBy
      });

      await invoice.populate([
        { path: 'patientId', select: 'firstName lastName email phone' },
        { path: 'appointmentId', select: 'appointmentDate appointmentTime reason' },
        { path: 'createdBy', select: 'firstName lastName' }
      ]);

      logger.info(`New invoice created: ${invoice.invoiceNumber}`);

      return invoice;
    } catch (error) {
      logger.error('Create invoice error:', error.message);
      throw error;
    }
  }

  // Get all invoices with filtering and pagination
  async getInvoices(query = {}, page = 1, limit = 10) {
    try {
      const skip = (page - 1) * limit;

      // Build filter object
      const filter = {};

      if (query.patientId) {
        filter.patientId = query.patientId;
      }

      if (query.appointmentId) {
        filter.appointmentId = query.appointmentId;
      }

      if (query.paymentStatus) {
        filter.paymentStatus = query.paymentStatus;
      }

      if (query.startDate && query.endDate) {
        filter.issueDate = {
          $gte: new Date(query.startDate),
          $lte: new Date(query.endDate)
        };
      }

      if (query.overdue === 'true') {
        filter.dueDate = { $lt: new Date() };
        filter.paymentStatus = { $ne: 'paid' };
      }

      const invoices = await Invoice.find(filter)
        .populate('patientId', 'firstName lastName email phone')
        .populate('appointmentId', 'appointmentDate appointmentTime reason status')
        .populate('createdBy', 'firstName lastName')
        .populate('updatedBy', 'firstName lastName')
        .sort({ issueDate: -1 })
        .skip(skip)
        .limit(limit);

      const total = await Invoice.countDocuments(filter);

      return {
        invoices,
        pagination: {
          page,
          limit,
          total,
          pages: Math.ceil(total / limit)
        }
      };
    } catch (error) {
      logger.error('Get invoices error:', error.message);
      throw error;
    }
  }

  // Get invoice by ID
  async getInvoiceById(invoiceId) {
    try {
      const invoice = await Invoice.findById(invoiceId)
        .populate('patientId', 'firstName lastName email phone dateOfBirth')
        .populate('appointmentId', 'appointmentDate appointmentTime reason status doctorId')
        .populate('createdBy', 'firstName lastName')
        .populate('updatedBy', 'firstName lastName');

      if (!invoice) {
        throw new Error('Invoice not found');
      }

      return invoice;
    } catch (error) {
      logger.error('Get invoice by ID error:', error.message);
      throw error;
    }
  }

  // Update invoice
  async updateInvoice(invoiceId, updateData, updatedBy) {
    try {
      const invoice = await Invoice.findByIdAndUpdate(
        invoiceId,
        { ...updateData, updatedBy },
        { new: true, runValidators: true }
      ).populate([
        { path: 'patientId', select: 'firstName lastName email phone' },
        { path: 'appointmentId', select: 'appointmentDate appointmentTime reason' },
        { path: 'createdBy', select: 'firstName lastName' },
        { path: 'updatedBy', select: 'firstName lastName' }
      ]);

      if (!invoice) {
        throw new Error('Invoice not found');
      }

      logger.info(`Invoice updated: ${invoice.invoiceNumber}`);

      return invoice;
    } catch (error) {
      logger.error('Update invoice error:', error.message);
      throw error;
    }
  }

  // Mark invoice as paid
  async markAsPaid(invoiceId, paymentMethod, updatedBy) {
    try {
      const invoice = await Invoice.findById(invoiceId);

      if (!invoice) {
        throw new Error('Invoice not found');
      }

      if (invoice.paymentStatus === 'paid') {
        throw new Error('Invoice is already paid');
      }

      invoice.paymentStatus = 'paid';
      invoice.paymentDate = new Date();
      invoice.paymentMethod = paymentMethod;
      invoice.updatedBy = updatedBy;

      await invoice.save();

      await invoice.populate([
        { path: 'patientId', select: 'firstName lastName email phone' },
        { path: 'appointmentId', select: 'appointmentDate appointmentTime reason' },
        { path: 'updatedBy', select: 'firstName lastName' }
      ]);

      logger.info(`Invoice marked as paid: ${invoice.invoiceNumber}`);

      return invoice;
    } catch (error) {
      logger.error('Mark as paid error:', error.message);
      throw error;
    }
  }

  // Cancel invoice
  async cancelInvoice(invoiceId, updatedBy) {
    try {
      const invoice = await Invoice.findById(invoiceId);

      if (!invoice) {
        throw new Error('Invoice not found');
      }

      if (invoice.paymentStatus === 'paid') {
        throw new Error('Cannot cancel a paid invoice');
      }

      invoice.paymentStatus = 'cancelled';
      invoice.updatedBy = updatedBy;

      await invoice.save();

      await invoice.populate([
        { path: 'patientId', select: 'firstName lastName email phone' },
        { path: 'appointmentId', select: 'appointmentDate appointmentTime reason' },
        { path: 'updatedBy', select: 'firstName lastName' }
      ]);

      logger.info(`Invoice cancelled: ${invoice.invoiceNumber}`);

      return invoice;
    } catch (error) {
      logger.error('Cancel invoice error:', error.message);
      throw error;
    }
  }

  // Get billing statistics
  async getBillingStats() {
    try {
      const stats = await Invoice.aggregate([
        {
          $group: {
            _id: '$paymentStatus',
            count: { $sum: 1 },
            totalAmount: { $sum: '$amount' }
          }
        }
      ]);

      const result = {
        totalInvoices: 0,
        totalRevenue: 0,
        pendingInvoices: 0,
        pendingAmount: 0,
        paidInvoices: 0,
        paidAmount: 0,
        overdueInvoices: 0,
        overdueAmount: 0,
        cancelledInvoices: 0,
        cancelledAmount: 0
      };

      stats.forEach(stat => {
        result.totalInvoices += stat.count;
        result.totalRevenue += stat.totalAmount;

        switch (stat._id) {
          case 'pending':
            result.pendingInvoices = stat.count;
            result.pendingAmount = stat.totalAmount;
            break;
          case 'paid':
            result.paidInvoices = stat.count;
            result.paidAmount = stat.totalAmount;
            break;
          case 'overdue':
            result.overdueInvoices = stat.count;
            result.overdueAmount = stat.totalAmount;
            break;
          case 'cancelled':
            result.cancelledInvoices = stat.count;
            result.cancelledAmount = stat.totalAmount;
            break;
        }
      });

      return result;
    } catch (error) {
      logger.error('Get billing stats error:', error.message);
      throw error;
    }
  }

  // Generate invoice for completed appointment (auto-generation)
  async generateInvoiceForAppointment(appointmentId, createdBy) {
    try {
      const appointment = await Appointment.findById(appointmentId)
        .populate('patientId')
        .populate('doctorId');

      if (!appointment) {
        throw new Error('Appointment not found');
      }

      if (appointment.status !== 'completed') {
        throw new Error('Can only generate invoices for completed appointments');
      }

      // Check if invoice already exists
      const existingInvoice = await Invoice.findOne({ appointmentId });
      if (existingInvoice) {
        throw new Error('Invoice already exists for this appointment');
      }

      // Default items for a standard consultation
      const items = [
        {
          description: 'Medical Consultation',
          quantity: 1,
          rate: 150.00,
          total: 150.00
        }
      ];

      const subtotal = items.reduce((sum, item) => sum + item.total, 0);
      const taxAmount = subtotal * 0.08; // 8% tax
      const totalAmount = subtotal + taxAmount;

      const dueDate = new Date();
      dueDate.setDate(dueDate.getDate() + 30);

      const invoiceData = {
        patientId: appointment.patientId._id,
        appointmentId: appointment._id,
        amount: totalAmount,
        description: `Medical consultation on ${appointment.appointmentDate.toDateString()} at ${appointment.appointmentTime}`,
        dueDate,
        items,
        taxAmount
      };

      return await this.createInvoice(invoiceData, createdBy);
    } catch (error) {
      logger.error('Generate invoice for appointment error:', error.message);
      throw error;
    }
  }
}

module.exports = new BillingService();