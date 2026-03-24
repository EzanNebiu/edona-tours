import { useState } from 'react';
import { Elements, PaymentElement, useStripe, useElements } from '@stripe/react-stripe-js';
import { loadStripe, type Appearance } from '@stripe/stripe-js';
import { Button } from '@/components/ui/Button';
import { showToast } from '@/components/ui/Toast';
import { Lock } from 'lucide-react';

const stripePromise = loadStripe(import.meta.env.VITE_STRIPE_PUBLISHABLE_KEY);

const appearance: Appearance = {
  theme: 'flat',
  variables: {
    colorPrimary: '#c9a84c',
    colorBackground: '#ffffff',
    colorText: '#0a2240',
    colorDanger: '#e74c3c',
    fontFamily: 'Outfit, sans-serif',
    borderRadius: '8px',
    spacingUnit: '4px',
  },
  rules: {
    '.Input': {
      border: '1px solid #e5e7eb',
      boxShadow: 'none',
    },
    '.Input:focus': {
      border: '1px solid #c9a84c',
      boxShadow: '0 0 0 2px rgba(201,168,76,0.2)',
    },
    '.Label': {
      fontWeight: '500',
      fontSize: '13px',
      color: '#6b7280',
    },
  },
};

interface PaymentFormInnerProps {
  onSuccess: () => void;
  bookingRef: string;
}

const PaymentFormInner = ({ onSuccess, bookingRef }: PaymentFormInnerProps) => {
  const stripe = useStripe();
  const elements = useElements();
  const [isProcessing, setIsProcessing] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!stripe || !elements) {
      return;
    }

    setIsProcessing(true);

    try {
      const { error } = await stripe.confirmPayment({
        elements,
        confirmParams: {
          return_url: window.location.origin + '/payment-success',
        },
        redirect: 'if_required',
      });

      if (error) {
        showToast(error.message || 'Gabim në pagesë', 'error');
      } else {
        showToast('Pagesa u krye me sukses!', 'success');
        onSuccess();
      }
    } catch (err) {
      showToast('Gabim në procesimin e pagesës', 'error');
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div>
        <h3 className="text-lg font-semibold text-[var(--color-navy)] mb-4">
          Detajet e Pagesës
        </h3>
        <p className="text-sm text-gray-600 mb-6">
          Rezervimi juaj: <span className="font-semibold text-[var(--color-navy)]">{bookingRef}</span>
        </p>

        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
          <p className="text-sm text-blue-900">
            <Lock className="w-4 h-4 inline mr-1" />
            Pagesa juaj është e sigurt dhe e enkriptuar. Ne nuk ruajmë informacionet e kartës suaj.
          </p>
        </div>

        <PaymentElement />
      </div>

      <Button
        type="submit"
        variant="primary"
        size="lg"
        className="w-full"
        isLoading={isProcessing}
        disabled={!stripe || isProcessing}
      >
        <Lock className="w-5 h-5 mr-2" />
        Paguaj Tani
      </Button>

      <p className="text-xs text-center text-gray-500">
        Duke klikuar "Paguaj Tani", ju pranoni kushtet tona të shërbimit dhe politikën e privatësisë.
      </p>
    </form>
  );
};

interface PaymentFormProps {
  clientSecret: string;
  onSuccess: () => void;
  bookingRef: string;
}

export const PaymentForm = ({ clientSecret, onSuccess, bookingRef }: PaymentFormProps) => {
  const options = {
    clientSecret,
    appearance,
  };

  return (
    <Elements stripe={stripePromise} options={options}>
      <PaymentFormInner onSuccess={onSuccess} bookingRef={bookingRef} />
    </Elements>
  );
};
