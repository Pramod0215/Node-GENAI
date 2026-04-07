import apiClient from '@/config/apiClient';
import type { LoginCredentials, SignupData, User } from '@/types';

export const authService = {
  async login(credentials: LoginCredentials): Promise<{ token: string; user: User }> {
    const response = await apiClient.post('/auth/login', credentials);
    console.log('Login response:', response);
    const { token, user } = response.data?.data ?? response.data;
    localStorage.setItem('authToken', token);
    localStorage.setItem('authUser', JSON.stringify(user));
    return { token, user };
  },

  async signup(data: SignupData): Promise<{ token: string; user: User }> {
    const response = await apiClient.post('/auth/signup', data);
    const { token, user } = response.data?.data ?? response.data;
    localStorage.setItem('authToken', token);
    localStorage.setItem('authUser', JSON.stringify(user));
    return { token, user };
  },

  async logout(): Promise<void> {
    try {
      await apiClient.post('/auth/logout');
    } catch (error) {
      // Ignore logout errors; clear local auth state anyway
    }
    localStorage.removeItem('authToken');
    localStorage.removeItem('authUser');
  },

  async getProfile(): Promise<User> {
    const response = await apiClient.get('/auth/profile');
    return response.data?.data ?? response.data;
  },

  getToken(): string | null {
    return localStorage.getItem('authToken');
  },

  getUser(): User | null {
    const userStr = localStorage.getItem('authUser');
    if (!userStr) return null;

    try {
      const parsed = JSON.parse(userStr);
      return parsed && typeof parsed === 'object' ? parsed : null;
    } catch {
      localStorage.removeItem('authUser');
      return null;
    }
  },

  isAuthenticated(): boolean {
    return !!this.getToken();
  },
};
