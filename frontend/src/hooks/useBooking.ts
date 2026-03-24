import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { bookingsApi } from '@/api/bookings';

export const useCreatePaymentIntent = () => {
  return useMutation({
    mutationFn: bookingsApi.createPaymentIntent,
  });
};

export const useBooking = (ref: string) => {
  return useQuery({
    queryKey: ['booking', ref],
    queryFn: () => bookingsApi.getByRef(ref),
    enabled: !!ref,
  });
};

export const useBookings = () => {
  return useQuery({
    queryKey: ['bookings'],
    queryFn: bookingsApi.getAll,
  });
};

export const useUpdateBookingStatus = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, status }: { id: number; status: 'confirmed' | 'cancelled' }) =>
      bookingsApi.updateStatus(id, status),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['bookings'] });
    },
  });
};
