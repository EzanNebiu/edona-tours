import { Link } from 'react-router-dom';
import { useOffers } from '@/hooks/useOffers';
import { OfferCard } from '@/components/offers/OfferCard';
import { OfferCardFeatured } from '@/components/offers/OfferCardFeatured';
import { Spinner } from '@/components/ui/Spinner';
import { Button } from '@/components/ui/Button';
import { ArrowRight } from 'lucide-react';

export const OffersGrid = () => {
  const { data: offers, isLoading, error } = useOffers();

  if (isLoading) {
    return (
      <section id="ofertat" className="py-20 bg-[var(--color-cream)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-center py-20">
            <Spinner size="lg" />
          </div>
        </div>
      </section>
    );
  }

  if (error) {
    return (
      <section id="ofertat" className="py-20 bg-[var(--color-cream)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center text-red-600">
            Gabim në ngarkimin e ofertave. Ju lutem provoni përsëri.
          </div>
        </div>
      </section>
    );
  }

  const activeOffers = offers?.filter((offer) => offer.is_active) || [];
  const featuredOffer = activeOffers.find((offer) => offer.is_featured);
  const regularOffers = activeOffers.filter((offer) => !offer.is_featured).slice(0, 5);

  return (
    <section id="ofertat" className="py-20 bg-[var(--color-cream)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <p className="eyebrow mb-4">Ofertat Tona</p>
          <h2
            className="text-4xl sm:text-5xl font-light text-[var(--color-navy)] mb-4"
            style={{ fontFamily: 'var(--font-family-heading)' }}
          >
            Paketa <span className="italic font-semibold">Ekskluzive</span> Udhëtimi
          </h2>
          <div className="gold-divider" />
          <p className="text-gray-600 max-w-2xl mx-auto mt-6">
            Zbuloni destinacionet më të bukura me ofertat tona speciale të dizajnuara për ju.
          </p>
        </div>

        {/* Grid */}
        {activeOffers.length === 0 ? (
          <div className="text-center py-12 text-gray-600">
            Asnjë ofertë e disponueshme momentalisht.
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-8">
              {featuredOffer && <OfferCardFeatured offer={featuredOffer} />}
              {regularOffers.map((offer) => (
                <OfferCard key={offer.id} offer={offer} />
              ))}
            </div>

            {/* View All Button */}
            <div className="text-center mt-12">
              <Link to="/ofertat">
                <Button variant="primary" size="lg">
                  Shiko Të Gjitha Ofertat <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
              </Link>
            </div>
          </>
        )}
      </div>
    </section>
  );
};
