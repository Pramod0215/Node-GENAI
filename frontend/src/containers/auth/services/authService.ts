import apiClient from '@/config/apiClient';
import type { LoginCredentials, SignupData, User } from '@/types';

export const authService = {
  async login(credentials: LoginCredentials): Promise<{ token: string; user: User }> {
    const response = await apiClient.post('/auth/login', credentials);
    const { token, user } = response.data;
    localStorage.setItem('authToken', token);
    return { token, user };
  },

  async signup(data: SignupData): Promise<{ token: string; user: User }> {
    const response = await apiClient.post('/auth/signup', data);
    const { token, user } = response.data;
    localStorage.setItem('authToken', token);
    return { token, user };
  },

  async logout(): Promise<void> {
    await apiClient.post('/auth/logout');
    localStorage.removeItem('authToken');
  },

  async getProfile(): Promise<User> {
    const response = await apiClient.get('/auth/profile');
    return response.data;
  },

  getToken(): string | null {
    return localStorage.getItem('authToken');
  },

  isAuthenticated(): boolean {
    return !!this.getToken();
  },
};
