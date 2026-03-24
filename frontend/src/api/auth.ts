import apiClient from './client';
import type { AuthUser, LoginCredentials, NewsletterSubscription, ApiResponse } from '@/types/api';

export const authApi = {
  login: async (credentials: LoginCredentials): Promise<AuthUser> => {
    const { data } = await apiClient.post<ApiResponse<AuthUser>>('/auth/login', credentials);
    if (!data.data) throw new Error('Login failed');
    return data.data;
  },

  logout: async (): Promise<void> => {
    await apiClient.post('/auth/logout');
  },

  getCurrentUser: async (): Promise<AuthUser> => {
    const { data } = await apiClient.get<ApiResponse<AuthUser>>('/auth/me');
    if (!data.data) throw new Error('Not authenticated');
    return data.data;
  },
};

export const newsletterApi = {
  subscribe: async (subscription: NewsletterSubscription): Promise<void> => {
    await apiClient.post('/newsletter', subscription);
  },
};
