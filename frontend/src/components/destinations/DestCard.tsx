import { useState } from 'react';
import { Clock, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { formatPrice } from '@/utils/formatPrice';
import { BookingModal } from '@/components/payment/BookingModal';
import type { Destination } from '@/types/destination';
import type { Offer } from '@/types/offer';

interface DestCardProps {
  destination: Destination;
}

export const DestCard = ({ destination }: DestCardProps) => {
  const [isHovered, setIsHovered] = useState(false);
  const [isBookingOpen, setIsBookingOpen] = useState(false);

  // Convert destination to an offer format for the booking modal
  const offerFromDestination: Offer = {
    id: destination.id,
    title: destination.offer_title,
    destination: destination.name,
    country: destination.country,
    flag: destination.flag,
    description: destination.offer_description,
    image_url: destination.image_url,
    duration_nights: destination.offer_duration_nights,
    duration_days: destination.offer_duration_days,
    price_from: destination.offer_price_from,
    currency: destination.currency,
    is_featured: destination.is_featured,
    is_active: destination.is_active,
    sort_order: destination.sort_order,
    created_at: destination.created_at,
    updated_at: destination.updated_at,
  };

  return (
    <div
      className="relative h-96 rounded-xl overflow-hidden shadow-lg cursor-pointer group"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Background Image */}
      <img
        src={destination.image_url}
        alt={destination.name}
        className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
      />
      
      {/* Default Overlay - Destination Info */}
      <div
        className={`absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent transition-opacity duration-500 ${
          isHovered ? 'opacity-0' : 'opacity-100'
        }`}
      >
        <div className="absolute bottom-6 left-6 right-6">
          <div className="flex items-center space-x-2 mb-2">
            <span className="text-3xl">{destination.flag}</span>
            <span className="text-white text-sm font-medium">{destination.country}</span>
          </div>
          <h3
            className="text-white text-3xl font-light mb-1"
            style={{ fontFamily: 'var(--font-family-heading)' }}
          >
            {destination.name}
          </h3>
          {destination.region && (
            <p className="text-gray-300 text-sm">{destination.region}</p>
          )}
        </div>
      </div>
      
      {/* Hover Overlay - Offer Details */}
      <div
        className={`absolute inset-0 bg-[var(--color-navy)]/95 backdrop-blur-sm transition-all duration-500 flex flex-col justify-center p-8 ${
          isHovered ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8 pointer-events-none'
        }`}
      >
        <div className="eyebrow mb-2 text-center">Ofertë Speciale</div>
        
        <h4
          className="text-white text-2xl font-light text-center mb-4"
          style={{ fontFamily: 'var(--font-family-heading)' }}
        >
          {destination.offer_title}
        </h4>
        
        <div className="gold-divider mb-4" />
        
        <p className="text-gray-300 text-sm text-center mb-6 line-clamp-3">
          {destination.offer_description}
        </p>
        
        <div className="flex items-center justify-center space-x-2 text-gray-300 mb-6">
          <Clock className="w-4 h-4 text-[var(--color-gold)]" />
          <span className="text-sm">
            {destination.offer_duration_nights} net / {destination.offer_duration_days} ditë
          </span>
        </div>
        
        <div className="text-center mb-6">
          <p className="text-xs text-gray-400 mb-1">Nga</p>
          <p className="text-3xl font-bold text-[var(--color-gold)]">
            {formatPrice(destination.offer_price_from, destination.currency)}
          </p>
          <p className="text-xs text-gray-400 mt-1">për person</p>
        </div>
        
        <div className="flex justify-center">
          <Button variant="primary" size="md" onClick={() => setIsBookingOpen(true)}>
            Rezervo Tani <ArrowRight className="ml-2 w-4 h-4" />
          </Button>
        </div>
      </div>

      <BookingModal
        isOpen={isBookingOpen}
        onClose={() => setIsBookingOpen(false)}
        offer={offerFromDestination}
      />
    </div>
  );
};
