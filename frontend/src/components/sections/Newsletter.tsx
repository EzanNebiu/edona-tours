import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useMutation } from '@tanstack/react-query';
import { Mail } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { newsletterApi } from '@/api/auth';
import { showToast } from '@/components/ui/Toast';

const newsletterSchema = z.object({
  email: z.string().email('Email i pasaktë'),
});

type NewsletterFormData = z.infer<typeof newsletterSchema>;

export const Newsletter = () => {
  const [isSubmitted, setIsSubmitted] = useState(false);
  
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<NewsletterFormData>({
    resolver: zodResolver(newsletterSchema),
  });

  const mutation = useMutation({
    mutationFn: newsletterApi.subscribe,
    onSuccess: () => {
      setIsSubmitted(true);
      showToast('Faleminderit për abonimin!', 'success');
      reset();
      setTimeout(() => setIsSubmitted(false), 3000);
    },
    onError: () => {
      showToast('Gabim në abonimin tuaj. Provoni përsëri.', 'error');
    },
  });

  const onSubmit = (data: NewsletterFormData) => {
    mutation.mutate(data);
  };

  return (
    <section id="kontakti" className="py-20 bg-gradient-to-br from-[var(--color-navy)] to-[var(--color-blue)] text-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <Mail className="w-16 h-16 mx-auto mb-6 text-[var(--color-gold)]" />
        
        <h2
          className="text-4xl sm:text-5xl font-light mb-4"
          style={{ fontFamily: 'var(--font-family-heading)' }}
        >
          Abonohuni për <span className="italic font-semibold text-[var(--color-gold)]">Ofertat</span> Ekskluzive
        </h2>
        
        <p className="text-gray-300 mb-8 text-lg">
          Merrni njoftimet e para për ofertat speciale dhe destinacionet e reja.
        </p>

        <form onSubmit={handleSubmit(onSubmit)} className="max-w-md mx-auto">
          <div className="flex flex-col sm:flex-row gap-3">
            <div className="flex-1">
              <input
                {...register('email')}
                type="email"
                placeholder="Email adresa juaj"
                className="w-full px-6 py-4 rounded-lg text-[var(--color-navy)] focus:outline-none focus:ring-2 focus:ring-[var(--color-gold)]"
              />
              {errors.email && (
                <p className="text-red-300 text-sm mt-2 text-left">{errors.email.message}</p>
              )}
            </div>
            <Button
              type="submit"
              variant="primary"
              size="lg"
              isLoading={mutation.isPending}
              disabled={isSubmitted}
            >
              {isSubmitted ? 'Abonuar ✓' : 'Abonohu'}
            </Button>
          </div>
        </form>

        <p className="text-gray-400 text-xs mt-4">
          Duke u abonuar, ju pranoni të merrni email nga ne. Mund të çabonoheni në çdo kohë.
        </p>
      </div>
    </section>
  );
};
