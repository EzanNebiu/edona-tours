import { formatPrice } from '@/utils/formatPrice';
import { Clock, Users, Calendar } from 'lucide-react';
import type { Offer } from '@/types/offer';

interface BookingSummaryProps {
  offer: Offer;
  numAdults: number;
  numChildren: number;
  travelDate: string;
}

export const BookingSummary = ({ offer, numAdults, numChildren, travelDate }: BookingSummaryProps) => {
  const adultPrice = offer.price_from;
  const childPrice = Math.round(adultPrice * 0.70);
  const totalAdultsPrice = numAdults * adultPrice;
  const totalChildrenPrice = numChildren * childPrice;
  const totalPrice = totalAdultsPrice + totalChildrenPrice;

  return (
    <div className="bg-[var(--color-light)] rounded-xl p-6 sticky top-6">
      <h3 className="text-lg font-semibold text-[var(--color-navy)] mb-4">Përmbledhje e Rezervimit</h3>
      
      {/* Offer Image */}
      <div className="relative h-40 rounded-lg overflow-hidden mb-4">
        <img
          src={offer.image_url}
          alt={offer.title}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
        <div className="absolute bottom-3 left-3 right-3">
          <p className="text-white text-sm font-medium">
            {offer.flag} {offer.destination}
          </p>
          <h4 className="text-white font-semibold line-clamp-1">{offer.title}</h4>
        </div>
      </div>

      {/* Details */}
      <div className="space-y-3 mb-4 pb-4 border-b border-gray-300">
        <div className="flex items-center text-sm text-gray-700">
          <Clock className="w-4 h-4 mr-2 text-[var(--color-gold)]" />
          <span>{offer.duration_nights} net / {offer.duration_days} ditë</span>
        </div>
        
        <div className="flex items-center text-sm text-gray-700">
          <Users className="w-4 h-4 mr-2 text-[var(--color-gold)]" />
          <span>
            {numAdults} {numAdults === 1 ? 'i rritur' : 'të rritur'}
            {numChildren > 0 && `, ${numChildren} ${numChildren === 1 ? 'fëmijë' : 'fëmijë'}`}
          </span>
        </div>

        {travelDate && (
          <div className="flex items-center text-sm text-gray-700">
            <Calendar className="w-4 h-4 mr-2 text-[var(--color-gold)]" />
            <span>{new Date(travelDate).toLocaleDateString('sq-AL', { 
              year: 'numeric', 
              month: 'long', 
              day: 'numeric' 
            })}</span>
          </div>
        )}
      </div>

      {/* Price Breakdown */}
      <div className="space-y-2 mb-4">
        <div className="flex justify-between text-sm">
          <span className="text-gray-600">
            {numAdults} × {numAdults === 1 ? 'I rritur' : 'Të rritur'}
          </span>
          <span className="font-medium text-gray-900">
            {formatPrice(totalAdultsPrice, offer.currency)}
          </span>
        </div>

        {numChildren > 0 && (
          <div className="flex justify-between text-sm">
            <span className="text-gray-600">
              {numChildren} × {numChildren === 1 ? 'Fëmijë' : 'Fëmijë'} (70%)
            </span>
            <span className="font-medium text-gray-900">
              {formatPrice(totalChildrenPrice, offer.currency)}
            </span>
          </div>
        )}
      </div>

      {/* Total */}
      <div className="pt-4 border-t border-gray-300">
        <div className="flex justify-between items-center">
          <span className="text-base font-semibold text-gray-700">Totali</span>
          <span className="text-2xl font-bold text-[var(--color-gold)]">
            {formatPrice(totalPrice, offer.currency)}
          </span>
        </div>
      </div>
    </div>
  );
};
