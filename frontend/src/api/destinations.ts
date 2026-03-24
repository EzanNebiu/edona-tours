import apiClient from './client';
import type { Destination } from '@/types/destination';
import type { ApiResponse } from '@/types/api';

export const destinationsApi = {
  getAll: async (): Promise<Destination[]> => {
    const { data } = await apiClient.get<ApiResponse<Destination[]>>('/destinations');
    return data.data || [];
  },

  getById: async (id: number): Promise<Destination> => {
    const { data } = await apiClient.get<ApiResponse<Destination>>(`/destinations/${id}`);
    if (!data.data) throw new Error('Destinacioni nuk u gjet');
    return data.data;
  },

  create: async (formData: FormData): Promise<Destination> => {
    const { data } = await apiClient.post<ApiResponse<Destination>>('/admin/destinations', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
    if (!data.data) throw new Error('Gabim në krijimin e destinacionit');
    return data.data;
  },

  update: async (id: number, formData: FormData): Promise<Destination> => {
    const { data } = await apiClient.post<ApiResponse<Destination>>(`/admin/destinations/${id}`, formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
    if (!data.data) throw new Error('Gabim në përditësimin e destinacionit');
    return data.data;
  },

  delete: async (id: number): Promise<void> => {
    await apiClient.delete(`/admin/destinations/${id}`);
  },
};
