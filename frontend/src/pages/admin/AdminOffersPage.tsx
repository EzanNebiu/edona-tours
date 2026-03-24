import { useState } from 'react';
import { useOffers, useCreateOffer, useUpdateOffer, useDeleteOffer } from '@/hooks/useOffers';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Button } from '@/components/ui/Button';
import { Modal } from '@/components/ui/Modal';
import { Spinner } from '@/components/ui/Spinner';
import { showToast } from '@/components/ui/Toast';
import { Plus, Edit, Trash2, Image as ImageIcon } from 'lucide-react';
import type { Offer, OfferFormData } from '@/types/offer';

const offerSchema = z.object({
  title: z.string().min(3, 'Titulli duhet të jetë së paku 3 karaktere'),
  destination: z.string().min(2, 'Destinacioni është i detyrueshëm'),
  country: z.string().min(2, 'Shteti është i detyrueshëm'),
  flag: z.string().min(1, 'Flamuri është i detyrueshëm'),
  description: z.string().min(10, 'Përshkrimi duhet të jetë së paku 10 karaktere'),
  duration_nights: z.number().min(1, 'Numri i netëve duhet të jetë më i madh se 0'),
  duration_days: z.number().min(1, 'Numri i ditëve duhet të jetë më i madh se 0'),
  price_from: z.number().min(1, 'Çmimi duhet të jetë më i madh se 0'),
  currency: z.string().default('EUR'),
  badge: z.string().optional(),
  badge_type: z.enum(['hot', 'default', 'luxury']).optional(),
  is_featured: z.boolean().default(false),
  is_active: z.boolean().default(true),
});

type OfferFormSchema = z.infer<typeof offerSchema>;

export const AdminOffersPage = () => {
  const { data: offers, isLoading } = useOffers();
  const createMutation = useCreateOffer();
  const updateMutation = useUpdateOffer();
  const deleteMutation = useDeleteOffer();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingOffer, setEditingOffer] = useState<Offer | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [imageFile, setImageFile] = useState<File | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
    setValue,
  } = useForm<OfferFormSchema>({
    resolver: zodResolver(offerSchema),
    defaultValues: {
      currency: 'EUR',
      is_featured: false,
      is_active: true,
      badge_type: 'default',
    },
  });

  const handleOpenModal = (offer?: Offer) => {
    if (offer) {
      setEditingOffer(offer);
      setValue('title', offer.title);
      setValue('destination', offer.destination);
      setValue('country', offer.country);
      setValue('flag', offer.flag);
      setValue('description', offer.description);
      setValue('duration_nights', offer.duration_nights);
      setValue('duration_days', offer.duration_days);
      setValue('price_from', offer.price_from);
      setValue('currency', offer.currency);
      setValue('badge', offer.badge || '');
      setValue('badge_type', offer.badge_type || 'default');
      setValue('is_featured', offer.is_featured);
      setValue('is_active', offer.is_active);
      setImagePreview(offer.image_url);
    } else {
      setEditingOffer(null);
      reset();
      setImagePreview(null);
      setImageFile(null);
    }
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setEditingOffer(null);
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

  const onSubmit = async (data: OfferFormSchema) => {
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
      if (editingOffer) {
        await updateMutation.mutateAsync({ id: editingOffer.id, formData });
        showToast('Oferta u përditësua me sukses!', 'success');
      } else {
        await createMutation.mutateAsync(formData);
        showToast('Oferta u krijua me sukses!', 'success');
      }
      handleCloseModal();
    } catch (error) {
      showToast('Gabim në ruajtjen e ofertës', 'error');
    }
  };

  const handleDelete = async (id: number) => {
    if (window.confirm('A jeni të sigurt që dëshironi të fshini këtë ofertë?')) {
      try {
        await deleteMutation.mutateAsync(id);
        showToast('Oferta u fshi me sukses!', 'success');
      } catch (error) {
        showToast('Gabim në fshirjen e ofertës', 'error');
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
        <h1 className="text-3xl font-bold text-[var(--color-navy)]">Menaxho Ofertat</h1>
        <Button variant="primary" onClick={() => handleOpenModal()}>
          <Plus className="w-5 h-5 mr-2" />
          Shto Ofertë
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
                Titulli
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Destinacioni
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Çmimi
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
            {offers?.map((offer) => (
              <tr key={offer.id}>
                <td className="px-6 py-4 whitespace-nowrap">
                  <img
                    src={offer.image_url}
                    alt={offer.title}
                    className="w-16 h-16 object-cover rounded"
                  />
                </td>
                <td className="px-6 py-4">
                  <div className="text-sm font-medium text-gray-900">{offer.title}</div>
                </td>
                <td className="px-6 py-4">
                  <div className="text-sm text-gray-900">
                    {offer.flag} {offer.destination}
                  </div>
                </td>
                <td className="px-6 py-4">
                  <div className="text-sm text-gray-900">€{offer.price_from}</div>
                </td>
                <td className="px-6 py-4">
                  <div className="flex flex-col gap-1">
                    <span
                      className={`inline-flex px-2 text-xs font-semibold rounded-full ${
                        offer.is_active ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                      }`}
                    >
                      {offer.is_active ? 'Aktive' : 'Jo Aktive'}
                    </span>
                    {offer.is_featured && (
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
                      onClick={() => handleOpenModal(offer)}
                    >
                      <Edit className="w-4 h-4" />
                    </Button>
                    <Button
                      variant="danger"
                      size="sm"
                      onClick={() => handleDelete(offer.id)}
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
        title={editingOffer ? 'Ndrysho Ofertën' : 'Shto Ofertë të Re'}
        size="lg"
      >
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Titulli</label>
              <input
                {...register('title')}
                type="text"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[var(--color-gold)]"
              />
              {errors.title && <p className="text-red-600 text-sm mt-1">{errors.title.message}</p>}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Destinacioni</label>
              <input
                {...register('destination')}
                type="text"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[var(--color-gold)]"
              />
              {errors.destination && <p className="text-red-600 text-sm mt-1">{errors.destination.message}</p>}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Shteti</label>
              <input
                {...register('country')}
                type="text"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[var(--color-gold)]"
              />
              {errors.country && <p className="text-red-600 text-sm mt-1">{errors.country.message}</p>}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Flamuri (emoji)</label>
              <input
                {...register('flag')}
                type="text"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[var(--color-gold)]"
                placeholder="🇹🇷"
              />
              {errors.flag && <p className="text-red-600 text-sm mt-1">{errors.flag.message}</p>}
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Përshkrimi</label>
            <textarea
              {...register('description')}
              rows={3}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[var(--color-gold)]"
            />
            {errors.description && <p className="text-red-600 text-sm mt-1">{errors.description.message}</p>}
          </div>

          <div className="grid grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Netë</label>
              <input
                {...register('duration_nights', { valueAsNumber: true })}
                type="number"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[var(--color-gold)]"
              />
              {errors.duration_nights && <p className="text-red-600 text-sm mt-1">{errors.duration_nights.message}</p>}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Ditë</label>
              <input
                {...register('duration_days', { valueAsNumber: true })}
                type="number"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[var(--color-gold)]"
              />
              {errors.duration_days && <p className="text-red-600 text-sm mt-1">{errors.duration_days.message}</p>}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Çmimi (€)</label>
              <input
                {...register('price_from', { valueAsNumber: true })}
                type="number"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[var(--color-gold)]"
              />
              {errors.price_from && <p className="text-red-600 text-sm mt-1">{errors.price_from.message}</p>}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Badge (opsionale)</label>
              <input
                {...register('badge')}
                type="text"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[var(--color-gold)]"
                placeholder="Super Ofertë"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Badge Type</label>
              <select
                {...register('badge_type')}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[var(--color-gold)]"
              >
                <option value="default">Default</option>
                <option value="hot">Hot</option>
                <option value="luxury">Luxury</option>
              </select>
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
              {editingOffer ? 'Përditëso' : 'Krijo'}
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
};
