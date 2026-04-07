import apiClient from '@/config/apiClient';
import type { Invoice } from '@/types';

export const billingService = {
  async getAllInvoices(): Promise<Invoice[]> {
    const response = await apiClient.get('/invoices');
    return response.data;
  },

  async getInvoiceById(id: string): Promise<Invoice> {
    const response = await apiClient.get(`/invoices/${id}`);
    return response.data;
  },

  async generateInvoice(data: Omit<Invoice, 'id'>): Promise<Invoice> {
    const response = await apiClient.post('/invoices/generate', data);
    return response.data;
  },

  async updatePaymentStatus(id: string, status: 'pending' | 'paid' | 'overdue'): Promise<Invoice> {
    const response = await apiClient.put(`/invoices/${id}`, { paymentStatus: status });
    return response.data;
  },
};
