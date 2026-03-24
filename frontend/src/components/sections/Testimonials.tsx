import { Quote, Star } from 'lucide-react';

const testimonials = [
  {
    name: 'Ariana Krasniqi',
    location: 'Prishtinë',
    rating: 5,
    text: 'Udhëtimi në Turqi ishte mahnitës! Edona Travel organizoi çdo detaj në mënyrë perfekte. Stafi shumë profesional dhe i sjellshëm.',
    image: 'https://i.pravatar.cc/150?img=1',
  },
  {
    name: 'Alban Mehmeti',
    location: 'Pejë',
    rating: 5,
    text: 'Shërbim i shkëlqyer! Na ndihmuan të gjenim ofertën më të mirë për pushimet në Greqi. Do t\'i rekomandojmë me siguri.',
    image: 'https://i.pravatar.cc/150?img=12',
  },
  {
    name: 'Valdete Hyseni',
    location: 'Gjakovë',
    rating: 5,
    text: 'Eksperiencë e paharrueshme në Dubai! Çdo gjë ishte e organizuar perfekt dhe çmimet ishin shumë konkurruese.',
    image: 'https://i.pravatar.cc/150?img=5',
  },
];

export const Testimonials = () => {
  return (
    <section className="py-20 bg-[var(--color-light)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <p className="eyebrow mb-4">Çfarë Thonë Klientët</p>
          <h2
            className="text-4xl sm:text-5xl font-light text-[var(--color-navy)] mb-4"
            style={{ fontFamily: 'var(--font-family-heading)' }}
          >
            Recensionet e <span className="italic font-semibold">Klientëve</span>
          </h2>
          <div className="gold-divider" />
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="bg-white rounded-xl p-8 shadow-md hover:shadow-xl transition-shadow duration-300 relative"
            >
              <Quote className="absolute top-6 right-6 w-12 h-12 text-[var(--color-gold)]/20" />
              
              <div className="flex items-center mb-6">
                <img
                  src={testimonial.image}
                  alt={testimonial.name}
                  className="w-16 h-16 rounded-full object-cover mr-4"
                />
                <div>
                  <h4 className="font-semibold text-[var(--color-navy)]">
                    {testimonial.name}
                  </h4>
                  <p className="text-sm text-gray-600">{testimonial.location}</p>
                </div>
              </div>

              <div className="flex mb-4">
                {Array.from({ length: testimonial.rating }).map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-[var(--color-gold)] text-[var(--color-gold)]" />
                ))}
              </div>

              <p className="text-gray-700 leading-relaxed italic">
                "{testimonial.text}"
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
