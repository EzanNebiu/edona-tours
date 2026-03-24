import { useEffect, useState } from 'react';
import { useInView } from 'react-intersection-observer';
import { Users, MapPin, Star, Award } from 'lucide-react';

interface Stat {
  icon: React.ReactNode;
  value: number;
  label: string;
  suffix?: string;
}

const stats: Stat[] = [
  { icon: <Users className="w-8 h-8" />, value: 15000, label: 'Klientë të Kënaqur', suffix: '+' },
  { icon: <MapPin className="w-8 h-8" />, value: 120, label: 'Destinacione', suffix: '+' },
  { icon: <Star className="w-8 h-8" />, value: 98, label: 'Kënaqësi', suffix: '%' },
  { icon: <Award className="w-8 h-8" />, value: 25, label: 'Vite Eksperiencë', suffix: '+' },
];

export const StatsBar = () => {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.3 });
  const [counts, setCounts] = useState(stats.map(() => 0));

  useEffect(() => {
    if (!inView) return;

    const duration = 2000;
    const steps = 60;
    const increment = duration / steps;

    stats.forEach((stat, index) => {
      let current = 0;
      const step = stat.value / steps;

      const timer = setInterval(() => {
        current += step;
        if (current >= stat.value) {
          current = stat.value;
          clearInterval(timer);
        }
        setCounts((prev) => {
          const newCounts = [...prev];
          newCounts[index] = Math.floor(current);
          return newCounts;
        });
      }, increment);
    });
  }, [inView]);

  return (
    <section ref={ref} className="bg-[var(--color-navy)] py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <div key={index} className="text-center">
              <div className="flex justify-center text-[var(--color-gold)] mb-4">
                {stat.icon}
              </div>
              <div className="text-4xl font-bold text-white mb-2" style={{ fontFamily: 'var(--font-family-heading)' }}>
                {counts[index]}{stat.suffix}
              </div>
              <div className="text-gray-300 text-sm font-medium">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
