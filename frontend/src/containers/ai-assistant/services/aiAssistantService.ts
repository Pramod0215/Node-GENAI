import apiClient from '@/config/apiClient';
import type { Message } from '@/types';

export const aiAssistantService = {
  async sendMessage(message: string): Promise<Message> {
    const response = await apiClient.post('/ai/chat', { message });
    return response.data;
  },

  async getConversationHistory(sessionId: string): Promise<Message[]> {
    const response = await apiClient.get(`/ai/chat/${sessionId}`);
    return response.data;
  },
};
