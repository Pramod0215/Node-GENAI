import apiClient from '@/config/apiClient';
import type { Patient } from '@/types';

export const patientService = {
  async getAllPatients(): Promise<Patient[]> {
    const response = await apiClient.get('/patients');
    return response.data;
  },

  async getPatientById(id: string): Promise<Patient> {
    const response = await apiClient.get(`/patients/${id}`);
    return response.data;
  },

  async createPatient(data: Omit<Patient, 'id' | 'createdAt' | 'updatedAt'>): Promise<Patient> {
    const response = await apiClient.post('/patients', data);
    return response.data;
  },

  async updatePatient(id: string, data: Partial<Patient>): Promise<Patient> {
    const response = await apiClient.put(`/patients/${id}`, data);
    return response.data;
  },

  async deletePatient(id: string): Promise<void> {
    await apiClient.delete(`/patients/${id}`);
  },
};
