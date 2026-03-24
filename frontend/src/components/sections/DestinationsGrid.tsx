import { Link } from 'react-router-dom';
import { useDestinations } from '@/hooks/useDestinations';
import { DestCard } from '@/components/destinations/DestCard';
import { Spinner } from '@/components/ui/Spinner';
import { Button } from '@/components/ui/Button';
import { ArrowRight } from 'lucide-react';

export const DestinationsGrid = () => {
  const { data: destinations, isLoading, error } = useDestinations();

  if (isLoading) {
    return (
      <section className="py-20 bg-white">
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
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center text-red-600">
            Gabim në ngarkimin e destinacioneve. Ju lutem provoni përsëri.
          </div>
        </div>
      </section>
    );
  }

  const activeDestinations = destinations?.filter((dest) => dest.is_active).slice(0, 6) || [];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <p className="eyebrow mb-4">Destinacionet</p>
          <h2
            className="text-4xl sm:text-5xl font-light text-[var(--color-navy)] mb-4"
            style={{ fontFamily: 'var(--font-family-heading)' }}
          >
            Eksploro Vendet Më të <span className="italic font-semibold">Mrekullueshme</span>
          </h2>
          <div className="gold-divider" />
          <p className="text-gray-600 max-w-2xl mx-auto mt-6">
            Nga plazhet eksotike deri në qytetet historike - ne ju çojmë kudo që dëshironi.
          </p>
        </div>

        {/* Grid */}
        {activeDestinations.length === 0 ? (
          <div className="text-center py-12 text-gray-600">
            Asnjë destinacion i disponueshëm momentalisht.
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {activeDestinations.map((destination) => (
                <DestCard key={destination.id} destination={destination} />
              ))}
            </div>

            {/* View All Button */}
            <div className="text-center mt-12">
              <Link to="/destinacionet">
                <Button variant="secondary" size="lg">
                  Shiko Të Gjitha Destinacionet <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
              </Link>
            </div>
          </>
        )}
      </div>
    </section>
  );
};
