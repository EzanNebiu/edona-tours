import { Button } from '@/components/ui/Button';
import { ArrowRight, Search } from 'lucide-react';

export const Hero = () => {
  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1488646953014-85cb44e25828?q=80&w=2835&auto=format&fit=crop"
          alt="Travel"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/50 to-black/70" />
      </div>
      
      {/* Content */}
      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="animate-fade-in-up">
          <p className="eyebrow mb-6 text-white">Zbulo Botën Me Ne</p>
          
          <h1
            className="text-5xl sm:text-6xl lg:text-7xl font-light text-white mb-6 leading-tight"
            style={{ fontFamily: 'var(--font-family-heading)', animationDelay: '0.2s' }}
          >
            Udhëtime të <span className="italic font-semibold text-[var(--color-gold)]">Paharrueshme</span>
            <br />
            Në Destinacionet Më të Mira
          </h1>
          
          <p
            className="text-xl text-gray-200 mb-10 max-w-2xl mx-auto leading-relaxed"
            style={{ animationDelay: '0.4s' }}
          >
            Eksplorojini destinacionet më të bukura të botës me paketa ekskluzive dhe çmime të pabesueshme.
          </p>
          
          <div
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
            style={{ animationDelay: '0.6s' }}
          >
            <Button variant="primary" size="lg" onClick={() => document.getElementById('ofertat')?.scrollIntoView({ behavior: 'smooth' })}>
              Shiko Ofertat <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
            <Button variant="outline" size="lg" className="bg-white/10 backdrop-blur-sm border-white text-white hover:bg-white hover:text-[var(--color-navy)]">
              <Search className="mr-2 w-5 h-5" />
              Kërko Destinacion
            </Button>
          </div>
        </div>
      </div>
      {/* CSS Animation */}
      <style>{`
        @keyframes fade-in-up {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-fade-in-up > * {
          animation: fade-in-up 0.8s ease-out forwards;
          opacity: 0;
        }
      `}</style>
    </section>
  );
};
