import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { destinationsApi } from '@/api/destinations';

export const useDestinations = () => {
  return useQuery({
    queryKey: ['destinations'],
    queryFn: destinationsApi.getAll,
  });
};

export const useDestination = (id: number) => {
  return useQuery({
    queryKey: ['destinations', id],
    queryFn: () => destinationsApi.getById(id),
    enabled: !!id,
  });
};

export const useCreateDestination = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: destinationsApi.create,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['destinations'] });
    },
  });
};

export const useUpdateDestination = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, formData }: { id: number; formData: FormData }) =>
      destinationsApi.update(id, formData),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['destinations'] });
    },
  });
};

export const useDeleteDestination = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: destinationsApi.delete,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['destinations'] });
    },
  });
};
