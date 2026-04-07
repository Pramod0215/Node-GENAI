import apiClient from '@/config/apiClient';
import type { Appointment } from '@/types';

export const appointmentService = {
  async getAllAppointments(): Promise<Appointment[]> {
    const response = await apiClient.get('/appointments');
    return response.data;
  },

  async getAppointmentById(id: string): Promise<Appointment> {
    const response = await apiClient.get(`/appointments/${id}`);
    return response.data;
  },

  async bookAppointment(data: Omit<Appointment, 'id' | 'createdAt'>): Promise<Appointment> {
    const response = await apiClient.post('/appointments', data);
    return response.data;
  },

  async updateAppointment(id: string, data: Partial<Appointment>): Promise<Appointment> {
    const response = await apiClient.put(`/appointments/${id}`, data);
    return response.data;
  },

  async cancelAppointment(id: string): Promise<void> {
    await apiClient.put(`/appointments/${id}/cancel`, {});
  },
};
