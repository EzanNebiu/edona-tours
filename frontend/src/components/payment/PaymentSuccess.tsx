import { CheckCircle, Mail, Home } from 'lucide-react';
import { Button } from '@/components/ui/Button';

interface PaymentSuccessProps {
  bookingRef: string;
  onClose: () => void;
}

export const PaymentSuccess = ({ bookingRef, onClose }: PaymentSuccessProps) => {
  return (
    <div className="text-center py-8">
      {/* Success Animation */}
      <div className="mb-6 inline-block">
        <div className="relative">
          <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center animate-scale-in">
            <CheckCircle className="w-16 h-16 text-green-600" />
          </div>
          <div className="absolute inset-0 w-24 h-24 bg-green-100 rounded-full animate-ping opacity-20" />
        </div>
      </div>

      <h2 className="text-3xl font-bold text-[var(--color-navy)] mb-4" style={{ fontFamily: 'var(--font-family-heading)' }}>
        Rezervimi u Konfirmua!
      </h2>

      <p className="text-gray-600 mb-6">
        Faleminderit për rezervimin tuaj. Pagesa juaj u procesua me sukses.
      </p>

      {/* Booking Reference */}
      <div className="bg-[var(--color-light)] border-2 border-[var(--color-gold)] rounded-lg p-6 mb-6 max-w-md mx-auto">
        <p className="text-sm text-gray-600 mb-2">Numri i Rezervimit</p>
        <p className="text-2xl font-bold text-[var(--color-navy)]" style={{ fontFamily: 'var(--font-family-heading)' }}>
          {bookingRef}
        </p>
        <p className="text-xs text-gray-500 mt-2">
          Ju lutem ruani këtë numër për referencë
        </p>
      </div>

      {/* Confirmation Message */}
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6 max-w-md mx-auto">
        <div className="flex items-start space-x-3">
          <Mail className="w-5 h-5 text-blue-600 mt-0.5 flex-shrink-0" />
          <div className="text-left">
            <p className="text-sm font-semibold text-blue-900 mb-1">
              Konfirmimi u dërgua në emailin tuaj
            </p>
            <p className="text-xs text-blue-700">
              Ekipi ynë do t'ju kontaktojë brenda 24 orëve për detajet finale të udhëtimit.
            </p>
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex flex-col sm:flex-row gap-3 justify-center mt-8">
        <Button variant="primary" size="lg" onClick={onClose}>
          <Home className="w-5 h-5 mr-2" />
          Kthehu në Faqe Kryesore
        </Button>
      </div>

      <style>{`
        @keyframes scale-in {
          from {
            transform: scale(0);
            opacity: 0;
          }
          to {
            transform: scale(1);
            opacity: 1;
          }
        }
        .animate-scale-in {
          animation: scale-in 0.5s ease-out;
        }
      `}</style>
    </div>
  );
};
