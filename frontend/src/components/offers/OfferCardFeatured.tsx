import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Clock, ArrowRight, Star } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { formatPrice } from '@/utils/formatPrice';
import { BookingModal } from '@/components/payment/BookingModal';
import type { Offer } from '@/types/offer';
import { cn } from '@/utils/cn';

interface OfferCardFeaturedProps {
  offer: Offer;
}

export const OfferCardFeatured = ({ offer }: OfferCardFeaturedProps) => {
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  return (
    <div className="bg-white rounded-xl shadow-lg overflow-hidden transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl group col-span-1 md:col-span-2">
      <div className="grid md:grid-cols-2 gap-0">
        <div className="relative h-80 md:h-full overflow-hidden">
          <img
            src={offer.image_url}
            alt={offer.title}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/40 to-transparent" />
          
          <div className="absolute top-4 left-4">
            <Badge variant={offer.badge_type}>
              <Star className="w-3 h-3 mr-1" />
              {offer.badge || 'E Zgjedhur'}
            </Badge>
          </div>
          
          <div className="absolute bottom-4 left-4 right-4">
            <div className="flex items-center space-x-2 text-white mb-2">
              <span className="text-3xl">{offer.flag}</span>
              <span className="text-base font-medium">{offer.country}</span>
            </div>
          </div>
        </div>
        
        <div className="p-8 flex flex-col justify-between">
          <div>
            <div className="eyebrow mb-2">Ofertë e Veçantë</div>
            <h3
              className="text-3xl font-light text-[var(--color-navy)] mb-2"
              style={{ fontFamily: 'var(--font-family-heading)' }}
            >
              {offer.destination}
            </h3>
            <div className="gold-divider" style={{ margin: '1rem 0' }} />
            
            <h4 className="text-xl font-semibold text-[var(--color-navy)] mb-4">
              {offer.title}
            </h4>
            
            <p className="text-gray-600 mb-6 leading-relaxed">
              {offer.description}
            </p>
            
            <div className="flex items-center space-x-2 text-gray-600 mb-6">
              <Clock className="w-5 h-5 text-[var(--color-gold)]" />
              <span>
                {offer.duration_nights} net / {offer.duration_days} ditë
              </span>
            </div>
          </div>
          
          <div className="flex items-center justify-between pt-6 border-t border-gray-200">
            <div>
              <p className="text-sm text-gray-500 mb-1">Çmimi fillon nga</p>
              <p className="text-3xl font-bold text-[var(--color-gold)]">
                {formatPrice(offer.price_from, offer.currency)}
              </p>
              <p className="text-xs text-gray-500 mt-1">për person</p>
            </div>
            
            <Button variant="primary" size="lg" onClick={() => setIsBookingOpen(true)}>
              Rezervo Tani <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
          </div>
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
