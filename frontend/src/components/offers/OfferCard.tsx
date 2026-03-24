import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Clock, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { formatPrice } from '@/utils/formatPrice';
import { BookingModal } from '@/components/payment/BookingModal';
import type { Offer } from '@/types/offer';

interface OfferCardProps {
  offer: Offer;
}

export const OfferCard = ({ offer }: OfferCardProps) => {
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  return (
    <div className="bg-white rounded-xl shadow-md overflow-hidden transition-all duration-300 hover:-translate-y-2 hover:shadow-xl group">
      <div className="relative h-64 overflow-hidden">
        <img
          src={offer.image_url}
          alt={offer.title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
        
        {offer.badge && (
          <div className="absolute top-4 right-4">
            <Badge variant={offer.badge_type}>{offer.badge}</Badge>
          </div>
        )}
        
        <div className="absolute bottom-4 left-4 right-4">
          <div className="flex items-center space-x-2 text-white mb-2">
            <span className="text-2xl">{offer.flag}</span>
            <span className="text-sm font-medium">{offer.country}</span>
          </div>
          <h3 className="text-white text-xl font-semibold" style={{ fontFamily: 'var(--font-family-heading)' }}>
            {offer.destination}
          </h3>
        </div>
      </div>
      
      <div className="p-5">
        <h4 className="text-lg font-semibold text-[var(--color-navy)] mb-3 line-clamp-2">
          {offer.title}
        </h4>
        
        <p className="text-gray-600 text-sm mb-4 line-clamp-2">
          {offer.description}
        </p>
        
        <div className="flex items-center justify-between mb-4 pb-4 border-b border-gray-200">
          <div className="flex items-center space-x-2 text-gray-600">
            <Clock className="w-4 h-4" />
            <span className="text-sm">
              {offer.duration_nights} net / {offer.duration_days} ditë
            </span>
          </div>
        </div>
        
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs text-gray-500 mb-1">Nga</p>
            <p className="text-2xl font-bold text-[var(--color-gold)]">
              {formatPrice(offer.price_from, offer.currency)}
            </p>
          </div>
          
          <Button variant="primary" size="sm" onClick={() => setIsBookingOpen(true)}>
            Rezervo Tani
          </Button>
        </div>
      </div>

      <BookingModal
        isOpen={isBookingOpen}
        onClose={() => setIsBookingOpen(false)}
        offer={offer}
      />
    </div>
  );
};
