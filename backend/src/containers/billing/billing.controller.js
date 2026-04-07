const billingService = require('./billing.service');
const ApiResponse = require('../../utils/apiResponse');
const logger = require('../../utils/logger');

class BillingController {
  // Create invoice
  async createInvoice(req, res, next) {
    try {
      const invoiceData = req.body;
      const createdBy = req.user.userId;

      const invoice = await billingService.createInvoice(invoiceData, createdBy);

      res.status(201).json(
        ApiResponse.created('Invoice created successfully', invoice)
      );
    } catch (error) {
      logger.error('Create invoice controller error:', error.message);
      next(error);
    }
  }

  // Get all invoices
  async getInvoices(req, res, next) {
    try {
      const { page = 1, limit = 10, patientId, appointmentId, paymentStatus, startDate, endDate, overdue } = req.query;

      const result = await billingService.getInvoices(
        { patientId, appointmentId, paymentStatus, startDate, endDate, overdue },
        parseInt(page),
        parseInt(limit)
      );

      res.json(
        ApiResponse.success('Invoices retrieved successfully', result)
      );
    } catch (error) {
      logger.error('Get invoices controller error:', error.message);
      next(error);
    }
  }

  // Get invoice by ID
  async getInvoiceById(req, res, next) {
    try {
      const { id } = req.params;

      const invoice = await billingService.getInvoiceById(id);

      res.json(
        ApiResponse.success('Invoice retrieved successfully', invoice)
      );
    } catch (error) {
      logger.error('Get invoice by ID controller error:', error.message);
      next(error);
    }
  }

  // Update invoice
  async updateInvoice(req, res, next) {
    try {
      const { id } = req.params;
      const updateData = req.body;

      const invoice = await billingService.updateInvoice(id, updateData, req.user.userId);

      res.json(
        ApiResponse.updated('Invoice updated successfully', invoice)
      );
    } catch (error) {
      logger.error('Update invoice controller error:', error.message);
      next(error);
    }
  }

  // Mark invoice as paid
  async markAsPaid(req, res, next) {
    try {
      const { id } = req.params;
      const { paymentMethod } = req.body;

      if (!paymentMethod) {
        return res.status(400).json(
          ApiResponse.error('Payment method is required')
        );
      }

      const invoice = await billingService.markAsPaid(id, paymentMethod, req.user.userId);

      res.json(
        ApiResponse.success('Invoice marked as paid successfully', invoice)
      );
    } catch (error) {
      logger.error('Mark as paid controller error:', error.message);
      next(error);
    }
  }

  // Cancel invoice
  async cancelInvoice(req, res, next) {
    try {
      const { id } = req.params;

      const invoice = await billingService.cancelInvoice(id, req.user.userId);

      res.json(
        ApiResponse.success('Invoice cancelled successfully', invoice)
      );
    } catch (error) {
      logger.error('Cancel invoice controller error:', error.message);
      next(error);
    }
  }

  // Get billing statistics
  async getBillingStats(req, res, next) {
    try {
      const stats = await billingService.getBillingStats();

      res.json(
        ApiResponse.success('Billing statistics retrieved successfully', stats)
      );
    } catch (error) {
      logger.error('Get billing stats controller error:', error.message);
      next(error);
    }
  }

  // Generate invoice for completed appointment
  async generateInvoiceForAppointment(req, res, next) {
    try {
      const { appointmentId } = req.params;

      const invoice = await billingService.generateInvoiceForAppointment(appointmentId, req.user.userId);

      res.status(201).json(
        ApiResponse.created('Invoice generated successfully', invoice)
      );
    } catch (error) {
      logger.error('Generate invoice for appointment controller error:', error.message);
      next(error);
    }
  }
}

module.exports = new BillingController();