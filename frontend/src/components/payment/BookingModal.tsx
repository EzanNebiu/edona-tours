import { useState } from 'react';
import { createPortal } from 'react-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { X } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { PaymentSteps } from './PaymentSteps';
import { BookingSummary } from './BookingSummary';
import { PaymentForm } from './PaymentForm';
import { PaymentSuccess } from './PaymentSuccess';
import { useCreatePaymentIntent } from '@/hooks/useBooking';
import { showToast } from '@/components/ui/Toast';
import type { Offer } from '@/types/offer';

const bookingSchema = z.object({
  customer_name: z.string().min(3, 'Emri duhet të jetë së paku 3 karaktere'),
  customer_email: z.string().email('Email adresa nuk është e vlefshme'),
  customer_phone: z.string().min(6, 'Numri i telefonit është i detyrueshëm'),
  num_adults: z.number().min(1, 'Së paku 1 i rritur është i detyrueshëm').max(20),
  num_children: z.number().min(0).max(20),
  travel_date: z.string().min(1, 'Ju lutem zgjidhni datën e udhëtimit'),
  special_requests: z.string().optional(),
});

type BookingFormData = z.infer<typeof bookingSchema>;

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  offer: Offer;
}

export const BookingModal = ({ isOpen, onClose, offer }: BookingModalProps) => {
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [clientSecret, setClientSecret] = useState<string>('');
  const [bookingRef, setBookingRef] = useState<string>('');

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
    reset,
  } = useForm<BookingFormData>({
    resolver: zodResolver(bookingSchema),
    defaultValues: {
      num_adults: 2,
      num_children: 0,
      travel_date: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    },
  });

  const createPaymentIntent = useCreatePaymentIntent();

  const numAdults = watch('num_adults');
  const numChildren = watch('num_children');
  const travelDate = watch('travel_date');

  const handleClose = () => {
    setStep(1);
    setClientSecret('');
    setBookingRef('');
    reset();
    onClose();
  };

  const onSubmit = async (data: BookingFormData) => {
    try {
      const result = await createPaymentIntent.mutateAsync({
        ...data,
        offer_id: offer.id,
      });
      
      setClientSecret(result.clientSecret);
      setBookingRef(result.bookingRef);
      setStep(2);
    } catch (error) {
      showToast('Gabim në krijimin e rezervimit. Provoni përsëri.', 'error');
    }
  };

  const handlePaymentSuccess = () => {
    setStep(3);
  };

  if (!isOpen) return null;

  const minDate = new Date().toISOString().split('T')[0];

  const modalContent = (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
      <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-6xl max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="sticky top-0 bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between z-10">
          <h2 className="text-2xl font-semibold text-[var(--color-navy)]">
            {step === 1 && 'Rezervoni Udhëtimin'}
            {step === 2 && 'Pagesa'}
            {step === 3 && 'Konfirmuar'}
          </h2>
          <button
            onClick={handleClose}
            className="p-2 hover:bg-gray-100 rounded-full transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="px-6 py-6">
          <PaymentSteps currentStep={step} />

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-2">
              {step === 1 && (
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                  <div>
                    <h3 className="text-lg font-semibold text-[var(--color-navy)] mb-4">
                      Informacionet e Udhëtarit
                    </h3>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          Emri i Plotë *
                        </label>
                        <input
                          {...register('customer_name')}
                          type="text"
                          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[var(--color-gold)]"
                          placeholder="Emri Mbiemri"
                        />
                        {errors.customer_name && (
                          <p className="text-red-600 text-sm mt-1">{errors.customer_name.message}</p>
                        )}
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          Email *
                        </label>
                        <input
                          {...register('customer_email')}
                          type="email"
                          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[var(--color-gold)]"
                          placeholder="emri@email.com"
                        />
                        {errors.customer_email && (
                          <p className="text-red-600 text-sm mt-1">{errors.customer_email.message}</p>
                        )}
                      </div>
                    </div>

                    <div className="mt-4">
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Telefoni *
                      </label>
                      <input
                        {...register('customer_phone')}
                        type="tel"
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[var(--color-gold)]"
                        placeholder="+383 XX XXX XXX"
                      />
                      {errors.customer_phone && (
                        <p className="text-red-600 text-sm mt-1">{errors.customer_phone.message}</p>
                      )}
                    </div>
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold text-[var(--color-navy)] mb-4">
                      Detajet e Udhëtimit
                    </h3>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          Të Rritur *
                        </label>
                        <input
                          {...register('num_adults', { valueAsNumber: true })}
                          type="number"
                          min="1"
                          max="20"
                          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[var(--color-gold)]"
                        />
                        {errors.num_adults && (
                          <p className="text-red-600 text-sm mt-1">{errors.num_adults.message}</p>
                        )}
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          Fëmijë (0-12 vjet)
                        </label>
                        <input
                          {...register('num_children', { valueAsNumber: true })}
                          type="number"
                          min="0"
                          max="20"
                          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[var(--color-gold)]"
                        />
                        {errors.num_children && (
                          <p className="text-red-600 text-sm mt-1">{errors.num_children.message}</p>
                        )}
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          Data e Nisjes *
                        </label>
                        <input
                          {...register('travel_date')}
                          type="date"
                          min={minDate}
                          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[var(--color-gold)]"
                        />
                        {errors.travel_date && (
                          <p className="text-red-600 text-sm mt-1">{errors.travel_date.message}</p>
                        )}
                      </div>
                    </div>

                    <div className="mt-4">
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Kërkesa Speciale (opsionale)
                      </label>
                      <textarea
                        {...register('special_requests')}
                        rows={3}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[var(--color-gold)]"
                        placeholder="Nëse keni ndonjë kërkesë speciale, ju lutem shkruani këtu..."
                      />
                    </div>
                  </div>

                  <Button
                    type="submit"
                    variant="primary"
                    size="lg"
                    className="w-full"
                    isLoading={createPaymentIntent.isPending}
                  >
                    Vazhdoni me Pagesën →
                  </Button>
                </form>
              )}

              {step === 2 && clientSecret && (
                <PaymentForm
                  clientSecret={clientSecret}
                  onSuccess={handlePaymentSuccess}
                  bookingRef={bookingRef}
                />
              )}

              {step === 3 && (
                <PaymentSuccess bookingRef={bookingRef} onClose={handleClose} />
              )}
            </div>

            {/* Sidebar - Summary */}
            <div className="lg:col-span-1">
              <BookingSummary
                offer={offer}
                numAdults={numAdults || 1}
                numChildren={numChildren || 0}
                travelDate={travelDate || ''}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  return createPortal(modalContent, document.body);
};
