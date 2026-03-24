import apiClient from './client';
import type { Booking, CreatePaymentIntentRequest, CreatePaymentIntentResponse } from '@/types/booking';
import type { ApiResponse } from '@/types/api';

export const bookingsApi = {
  createPaymentIntent: async (data: CreatePaymentIntentRequest): Promise<CreatePaymentIntentResponse> => {
    const { data: response } = await apiClient.post<ApiResponse<CreatePaymentIntentResponse>>(
      '/bookings/create-intent',
      data
    );
    if (!response.data) throw new Error('Failed to create payment intent');
    return response.data;
  },

  getByRef: async (ref: string): Promise<Booking> => {
    const { data: response } = await apiClient.get<ApiResponse<Booking>>(`/bookings/${ref}`);
    if (!response.data) throw new Error('Booking not found');
    return response.data;
  },

  getAll: async (): Promise<Booking[]> => {
    const { data: response } = await apiClient.get<ApiResponse<Booking[]>>('/admin/bookings');
    return response.data || [];
  },

  updateStatus: async (id: number, status: 'confirmed' | 'cancelled'): Promise<void> => {
    await apiClient.patch(`/admin/bookings/${id}/status`, { booking_status: status });
  },
};
