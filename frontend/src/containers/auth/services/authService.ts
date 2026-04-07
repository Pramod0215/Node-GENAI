import apiClient from '@/config/apiClient';
import type { LoginCredentials, SignupData, User } from '@/types';

export const authService = {
  async login(credentials: LoginCredentials): Promise<{ token: string; user: User }> {
    const response = await apiClient.post('/auth/login', credentials);
    const { token, user } = response.data;
    localStorage.setItem('authToken', token);
    localStorage.setItem('authUser', JSON.stringify(user));
    return { token, user };
  },

  async signup(data: SignupData): Promise<{ token: string; user: User }> {
    const response = await apiClient.post('/auth/signup', data);
    const { token, user } = response.data;
    localStorage.setItem('authToken', token);
    localStorage.setItem('authUser', JSON.stringify(user));
    return { token, user };
  },

  async logout(): Promise<void> {
    await apiClient.post('/auth/logout');
    localStorage.removeItem('authToken');
    localStorage.removeItem('authUser');
  },

  async getProfile(): Promise<User> {
    const response = await apiClient.get('/auth/profile');
    return response.data;
  },

  getToken(): string | null {
    return localStorage.getItem('authToken');
  },

  getUser(): User | null {
    const userStr = localStorage.getItem('authUser');
    return userStr ? JSON.parse(userStr) : null;
  },

  isAuthenticated(): boolean {
    return !!this.getToken();
  },
};
