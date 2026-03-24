import { Hero } from '@/components/sections/Hero';
import { StatsBar } from '@/components/sections/StatsBar';
import { OffersGrid } from '@/components/sections/OffersGrid';
import { DestinationsGrid } from '@/components/sections/DestinationsGrid';
import { WhyUs } from '@/components/sections/WhyUs';
import { Testimonials } from '@/components/sections/Testimonials';
import { Newsletter } from '@/components/sections/Newsletter';

export const HomePage = () => {
  return (
    <div>
      <Hero />
      <StatsBar />
      <OffersGrid />
      <DestinationsGrid />
      <WhyUs />
      <Testimonials />
      <Newsletter />
    </div>
  );
};
