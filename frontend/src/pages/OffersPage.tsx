import { useOffers } from '@/hooks/useOffers';
import { OfferCard } from '@/components/offers/OfferCard';
import { OfferCardFeatured } from '@/components/offers/OfferCardFeatured';
import { Spinner } from '@/components/ui/Spinner';

export const OffersPage = () => {
  const { data: offers, isLoading, error } = useOffers();

  if (isLoading) {
    return (
      <div className="min-h-screen pt-32 pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-center py-20">
            <Spinner size="lg" />
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen pt-32 pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center text-red-600">
            Gabim në ngarkimin e ofertave. Ju lutem provoni përsëri.
          </div>
        </div>
      </div>
    );
  }

  const activeOffers = offers?.filter((offer) => offer.is_active) || [];
  const featuredOffers = activeOffers.filter((offer) => offer.is_featured);
  const regularOffers = activeOffers.filter((offer) => !offer.is_featured);

  return (
    <div className="min-h-screen pt-32 pb-20 bg-[var(--color-cream)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Page Header */}
        <div className="text-center mb-16">
          <p className="eyebrow mb-4">Të Gjitha Ofertat</p>
          <h1
            className="text-5xl sm:text-6xl font-light text-[var(--color-navy)] mb-4"
            style={{ fontFamily: 'var(--font-family-heading)' }}
          >
            Paketa <span className="italic font-semibold">Ekskluzive</span> Udhëtimi
          </h1>
          <div className="gold-divider" />
          <p className="text-gray-600 max-w-2xl mx-auto mt-6">
            Zgjidhni nga paketa tona të plotë të udhëtimeve në destinacionet më të bukura të botës.
          </p>
        </div>

        {activeOffers.length === 0 ? (
          <div className="text-center py-12 text-gray-600">
            Asnjë ofertë e disponueshme momentalisht.
          </div>
        ) : (
          <>
            {/* Featured Offers */}
            {featuredOffers.length > 0 && (
              <div className="mb-16">
                <h2 className="text-2xl font-semibold text-[var(--color-navy)] mb-6">
                  Ofertat e Zgjedhura
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  {featuredOffers.map((offer) => (
                    <OfferCardFeatured key={offer.id} offer={offer} />
                  ))}
                </div>
              </div>
            )}

            {/* Regular Offers */}
            {regularOffers.length > 0 && (
              <div>
                <h2 className="text-2xl font-semibold text-[var(--color-navy)] mb-6">
                  Të Gjitha Ofertat
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {regularOffers.map((offer) => (
                    <OfferCard key={offer.id} offer={offer} />
                  ))}
                </div>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
};
