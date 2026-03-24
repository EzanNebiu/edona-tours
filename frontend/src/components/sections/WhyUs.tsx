import { Shield, HeadphonesIcon, Award, TrendingUp } from 'lucide-react';

const features = [
  {
    icon: <Shield className="w-10 h-10" />,
    title: 'Sigurisë dhe Besueshmëri',
    description: 'Agjenci e licencuar dhe e certifikuar me eksperiencë mbi 25 vjet në industrinë e turizmit.',
  },
  {
    icon: <HeadphonesIcon className="w-10 h-10" />,
    title: 'Mbështetje 24/7',
    description: 'Ekipi ynë është i disponueshëm çdo kohë për të ju ndihmuar gjatë udhëtimit tuaj.',
  },
  {
    icon: <Award className="w-10 h-10" />,
    title: 'Çmime Konkurruese',
    description: 'Ofertat më të mira në treg me raporte cilësi-çmim të shkëlqyer për çdo buxhet.',
  },
  {
    icon: <TrendingUp className="w-10 h-10" />,
    title: 'Paketa të Personalizuara',
    description: 'Krijojmë udhëtime të përshtatura sipas nevojave dhe dëshirave tuaja individuale.',
  },
];

export const WhyUs = () => {
  return (
    <section id="rreth-nesh" className="py-20 bg-[var(--color-navy)] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <p className="eyebrow mb-4">Pse Ne?</p>
          <h2
            className="text-4xl sm:text-5xl font-light mb-4"
            style={{ fontFamily: 'var(--font-family-heading)' }}
          >
            Çfarë Na Bën <span className="italic font-semibold text-[var(--color-gold)]">Të Veçantë</span>
          </h2>
          <div className="gold-divider" />
          <p className="text-gray-300 max-w-2xl mx-auto mt-6">
            Me vite eksperiencë dhe mijëra klientë të kënaqur, ne jemi zgjedhja juaj e besuar për udhëtime.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="bg-white/5 backdrop-blur-sm rounded-xl p-8 text-center hover:bg-white/10 transition-all duration-300 hover:-translate-y-2"
            >
              <div className="flex justify-center text-[var(--color-gold)] mb-6">
                {feature.icon}
              </div>
              <h3
                className="text-xl font-semibold mb-4"
                style={{ fontFamily: 'var(--font-family-heading)' }}
              >
                {feature.title}
              </h3>
              <p className="text-gray-300 text-sm leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
