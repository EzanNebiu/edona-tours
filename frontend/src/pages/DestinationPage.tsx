import { useDestinations } from '@/hooks/useDestinations';
import { DestCard } from '@/components/destinations/DestCard';
import { Spinner } from '@/components/ui/Spinner';

export const DestinationPage = () => {
  const { data: destinations, isLoading, error } = useDestinations();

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
            Gabim në ngarkimin e destinacioneve. Ju lutem provoni përsëri.
          </div>
        </div>
      </div>
    );
  }

  const activeDestinations = destinations?.filter((dest) => dest.is_active) || [];

  return (
    <div className="min-h-screen pt-32 pb-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Page Header */}
        <div className="text-center mb-16">
          <p className="eyebrow mb-4">Destinacionet</p>
          <h1
            className="text-5xl sm:text-6xl font-light text-[var(--color-navy)] mb-4"
            style={{ fontFamily: 'var(--font-family-heading)' }}
          >
            Eksploro <span className="italic font-semibold">Botën</span>
          </h1>
          <div className="gold-divider" />
          <p className="text-gray-600 max-w-2xl mx-auto mt-6">
            Nga plazhet eksotike deri në qytetet historike - ne ju çojmë kudo që dëshironi.
          </p>
        </div>

        {activeDestinations.length === 0 ? (
          <div className="text-center py-12 text-gray-600">
            Asnjë destinacion i disponueshëm momentalisht.
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {activeDestinations.map((destination) => (
              <DestCard key={destination.id} destination={destination} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
