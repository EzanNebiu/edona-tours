import { useState } from 'react';
import { useDestinations, useCreateDestination, useUpdateDestination, useDeleteDestination } from '@/hooks/useDestinations';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Button } from '@/components/ui/Button';
import { Modal } from '@/components/ui/Modal';
import { Spinner } from '@/components/ui/Spinner';
import { showToast } from '@/components/ui/Toast';
import { Plus, Edit, Trash2 } from 'lucide-react';
import type { Destination } from '@/types/destination';

const destinationSchema = z.object({
  name: z.string().min(2, 'Emri duhet të jetë së paku 2 karaktere'),
  country: z.string().min(2, 'Shteti është i detyrueshëm'),
  flag: z.string().min(1, 'Flamuri është i detyrueshëm'),
  region: z.string().min(2, 'Rajoni është i detyrueshëm'),
  offer_title: z.string().min(3, 'Titulli i ofertës duhet të jetë së paku 3 karaktere'),
  offer_description: z.string().min(10, 'Përshkrimi duhet të jetë së paku 10 karaktere'),
  offer_duration_nights: z.number().min(1, 'Numri i netëve duhet të jetë më i madh se 0'),
  offer_duration_days: z.number().min(1, 'Numri i ditëve duhet të jetë më i madh se 0'),
  offer_price_from: z.number().min(1, 'Çmimi duhet të jetë më i madh se 0'),
  currency: z.string().default('EUR'),
  is_featured: z.boolean().default(false),
  is_active: z.boolean().default(true),
});

type DestinationFormSchema = z.infer<typeof destinationSchema>;

export const AdminDestinationsPage = () => {
  const { data: destinations, isLoading } = useDestinations();
  const createMutation = useCreateDestination();
  const updateMutation = useUpdateDestination();
  const deleteMutation = useDeleteDestination();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingDestination, setEditingDestination] = useState<Destination | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [imageFile, setImageFile] = useState<File | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
    setValue,
  } = useForm<DestinationFormSchema>({
    resolver: zodResolver(destinationSchema),
    defaultValues: {
      currency: 'EUR',
      is_featured: false,
      is_active: true,
    },
  });

  const handleOpenModal = (destination?: Destination) => {
    if (destination) {
      setEditingDestination(destination);
      setValue('name', destination.name);
      setValue('country', destination.country);
      setValue('flag', destination.flag);
      setValue('region', destination.region);
      setValue('offer_title', destination.offer_title);
      setValue('offer_description', destination.offer_description);
      setValue('offer_duration_nights', destination.offer_duration_nights);
      setValue('offer_duration_days', destination.offer_duration_days);
      setValue('offer_price_from', destination.offer_price_from);
      setValue('currency', destination.currency);
      setValue('is_featured', destination.is_featured);
      setValue('is_active', destination.is_active);
      setImagePreview(destination.image_url);
    } else {
      setEditingDestination(null);
      reset();
      setImagePreview(null);
      setImageFile(null);
    }
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setEditingDestination(null);
    reset();
    setImagePreview(null);
    setImageFile(null);
  };

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setImageFile(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const onSubmit = async (data: DestinationFormSchema) => {
    const formData = new FormData();
    Object.entries(data).forEach(([key, value]) => {
      if (value !== undefined && value !== null) {
        formData.append(key, value.toString());
      }
    });

    if (imageFile) {
      formData.append('image', imageFile);
    }

    try {
      if (editingDestination) {
        await updateMutation.mutateAsync({ id: editingDestination.id, formData });
        showToast('Destinacioni u përditësua me sukses!', 'success');
      } else {
        await createMutation.mutateAsync(formData);
        showToast('Destinacioni u krijua me sukses!', 'success');
      }
      handleCloseModal();
    } catch (error) {
      showToast('Gabim në ruajtjen e destinacionit', 'error');
    }
  };

  const handleDelete = async (id: number) => {
    if (window.confirm('A jeni të sigurt që dëshironi të fshini këtë destinacion?')) {
      try {
        await deleteMutation.mutateAsync(id);
        showToast('Destinacioni u fshi me sukses!', 'success');
      } catch (error) {
        showToast('Gabim në fshirjen e destinacionit', 'error');
      }
    }
  };

  if (isLoading) {
    return (
      <div className="flex justify-center py-20">
        <Spinner size="lg" />
      </div>
    );
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-3xl font-bold text-[var(--color-navy)]">Menaxho Destinacionet</h1>
        <Button variant="primary" onClick={() => handleOpenModal()}>
          <Plus className="w-5 h-5 mr-2" />
          Shto Destinacion
        </Button>
      </div>

      <div className="bg-white rounded-lg shadow-md overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-50 border-b border-gray-200">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Imazhi
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Emri
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Shteti / Rajoni
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Çmimi Ofertës
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Status
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Veprime
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {destinations?.map((destination) => (
              <tr key={destination.id}>
                <td className="px-6 py-4 whitespace-nowrap">
                  <img
                    src={destination.image_url}
                    alt={destination.name}
                    className="w-16 h-16 object-cover rounded"
                  />
                </td>
                <td className="px-6 py-4">
                  <div className="text-sm font-medium text-gray-900">{destination.name}</div>
                </td>
                <td className="px-6 py-4">
                  <div className="text-sm text-gray-900">
                    {destination.flag} {destination.country}
                  </div>
                  <div className="text-xs text-gray-500">{destination.region}</div>
                </td>
                <td className="px-6 py-4">
                  <div className="text-sm text-gray-900">€{destination.offer_price_from}</div>
                </td>
                <td className="px-6 py-4">
                  <div className="flex flex-col gap-1">
                    <span
                      className={`inline-flex px-2 text-xs font-semibold rounded-full ${
                        destination.is_active ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                      }`}
                    >
                      {destination.is_active ? 'Aktive' : 'Jo Aktive'}
                    </span>
                    {destination.is_featured && (
                      <span className="inline-flex px-2 text-xs font-semibold rounded-full bg-yellow-100 text-yellow-800">
                        E Zgjedhur
                      </span>
                    )}
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                  <div className="flex gap-2">
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => handleOpenModal(destination)}
                    >
                      <Edit className="w-4 h-4" />
                    </Button>
                    <Button
                      variant="danger"
                      size="sm"
                      onClick={() => handleDelete(destination.id)}
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        title={editingDestination ? 'Ndrysho Destinacionin' : 'Shto Destinacion të Ri'}
        size="lg"
      >
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Emri i Destinacionit</label>
              <input
                {...register('name')}
                type="text"
                placeholder="Santorini"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[var(--color-gold)]"
              />
              {errors.name && <p className="text-red-600 text-sm mt-1">{errors.name.message}</p>}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Shteti</label>
              <input
                {...register('country')}
                type="text"
                placeholder="Greqi"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[var(--color-gold)]"
              />
              {errors.country && <p className="text-red-600 text-sm mt-1">{errors.country.message}</p>}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Flamuri (emoji)</label>
              <input
                {...register('flag')}
                type="text"
                placeholder="🇬🇷"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[var(--color-gold)]"
              />
              {errors.flag && <p className="text-red-600 text-sm mt-1">{errors.flag.message}</p>}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Rajoni</label>
              <input
                {...register('region')}
                type="text"
                placeholder="Evropë, Azi, Afrika"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[var(--color-gold)]"
              />
              {errors.region && <p className="text-red-600 text-sm mt-1">{errors.region.message}</p>}
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Titulli i Ofertës</label>
            <input
              {...register('offer_title')}
              type="text"
              placeholder="Santorini — Perla e Egjeut"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[var(--color-gold)]"
            />
            {errors.offer_title && <p className="text-red-600 text-sm mt-1">{errors.offer_title.message}</p>}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Përshkrimi i Ofertës</label>
            <textarea
              {...register('offer_description')}
              rows={3}
              placeholder="Shtëpitë bardhe dhe kupulat blu, perëndimi i diellit dhe deti i kristaltë."
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[var(--color-gold)]"
            />
            {errors.offer_description && <p className="text-red-600 text-sm mt-1">{errors.offer_description.message}</p>}
          </div>

          <div className="grid grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Netë</label>
              <input
                {...register('offer_duration_nights', { valueAsNumber: true })}
                type="number"
                min="1"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[var(--color-gold)]"
              />
              {errors.offer_duration_nights && <p className="text-red-600 text-sm mt-1">{errors.offer_duration_nights.message}</p>}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Ditë</label>
              <input
                {...register('offer_duration_days', { valueAsNumber: true })}
                type="number"
                min="1"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[var(--color-gold)]"
              />
              {errors.offer_duration_days && <p className="text-red-600 text-sm mt-1">{errors.offer_duration_days.message}</p>}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Çmimi (€)</label>
              <input
                {...register('offer_price_from', { valueAsNumber: true })}
                type="number"
                min="1"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[var(--color-gold)]"
              />
              {errors.offer_price_from && <p className="text-red-600 text-sm mt-1">{errors.offer_price_from.message}</p>}
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Imazhi</label>
            <input
              type="file"
              accept="image/*"
              onChange={handleImageChange}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[var(--color-gold)]"
            />
            {imagePreview && (
              <div className="mt-2">
                <img src={imagePreview} alt="Preview" className="w-full h-48 object-cover rounded-lg" />
              </div>
            )}
          </div>

          <div className="flex items-center gap-4">
            <label className="flex items-center">
              <input
                {...register('is_featured')}
                type="checkbox"
                className="mr-2"
              />
              <span className="text-sm font-medium text-gray-700">E Zgjedhur</span>
            </label>

            <label className="flex items-center">
              <input
                {...register('is_active')}
                type="checkbox"
                className="mr-2"
              />
              <span className="text-sm font-medium text-gray-700">Aktive</span>
            </label>
          </div>

          <div className="flex justify-end gap-3 pt-4">
            <Button type="button" variant="ghost" onClick={handleCloseModal}>
              Anulo
            </Button>
            <Button
              type="submit"
              variant="primary"
              isLoading={createMutation.isPending || updateMutation.isPending}
            >
              {editingDestination ? 'Ruaj Ndryshimet' : 'Shto Destinacionin'}
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
};
