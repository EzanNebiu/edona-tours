import apiClient from './client';
import type { Offer } from '@/types/offer';
import type { ApiResponse } from '@/types/api';

export const offersApi = {
  getAll: async (): Promise<Offer[]> => {
    const { data } = await apiClient.get<ApiResponse<Offer[]>>('/offers');
    return data.data || [];
  },

  getById: async (id: number): Promise<Offer> => {
    const { data } = await apiClient.get<ApiResponse<Offer>>(`/offers/${id}`);
    if (!data.data) throw new Error('Oferta nuk u gjet');
    return data.data;
  },

  create: async (formData: FormData): Promise<Offer> => {
    const { data } = await apiClient.post<ApiResponse<Offer>>('/admin/offers', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
    if (!data.data) throw new Error('Gabim në krijimin e ofertës');
    return data.data;
  },

  update: async (id: number, formData: FormData): Promise<Offer> => {
    const { data } = await apiClient.post<ApiResponse<Offer>>(`/admin/offers/${id}`, formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
    if (!data.data) throw new Error('Gabim në përditësimin e ofertës');
    return data.data;
  },

  delete: async (id: number): Promise<void> => {
    await apiClient.delete(`/admin/offers/${id}`);
  },

  reorder: async (id: number, sortOrder: number): Promise<void> => {
    await apiClient.patch(`/admin/offers/${id}/reorder`, { sort_order: sortOrder });
  },
};
