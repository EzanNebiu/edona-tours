import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { offersApi } from '@/api/offers';
import type { Offer } from '@/types/offer';

export const useOffers = () => {
  return useQuery({
    queryKey: ['offers'],
    queryFn: offersApi.getAll,
  });
};

export const useOffer = (id: number) => {
  return useQuery({
    queryKey: ['offers', id],
    queryFn: () => offersApi.getById(id),
    enabled: !!id,
  });
};

export const useCreateOffer = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: offersApi.create,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['offers'] });
    },
  });
};

export const useUpdateOffer = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, formData }: { id: number; formData: FormData }) =>
      offersApi.update(id, formData),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['offers'] });
    },
  });
};

export const useDeleteOffer = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: offersApi.delete,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['offers'] });
    },
  });
};

export const useReorderOffer = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, sortOrder }: { id: number; sortOrder: number }) =>
      offersApi.reorder(id, sortOrder),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['offers'] });
    },
  });
};
