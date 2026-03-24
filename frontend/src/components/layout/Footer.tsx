import { Link } from 'react-router-dom';
import { Facebook, Instagram, Mail, Phone, MapPin } from 'lucide-react';

export const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[var(--color-navy)] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div>
            <h3 className="text-xl font-semibold mb-4 text-[var(--color-gold)]" style={{ fontFamily: 'var(--font-family-heading)' }}>
              Edona Travel
            </h3>
            <p className="text-gray-300 text-sm mb-4">
              Agjencia juaj e besuar për udhëtime të paharrueshme në destinacionet më të bukura të botës.
            </p>
            <div className="flex space-x-4">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[var(--color-gold)] transition-colors"
              >
                <Facebook className="w-5 h-5" />
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[var(--color-gold)] transition-colors"
              >
                <Instagram className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-4 text-[var(--color-gold)]">Lidhje të Shpejta</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/" className="text-gray-300 hover:text-[var(--color-gold)] transition-colors">
                  Kryefaqja
                </Link>
              </li>
              <li>
                <Link to="/ofertat" className="text-gray-300 hover:text-[var(--color-gold)] transition-colors">
                  Ofertat
                </Link>
              </li>
              <li>
                <Link to="/destinacionet" className="text-gray-300 hover:text-[var(--color-gold)] transition-colors">
                  Destinacionet
                </Link>
              </li>
              <li>
                <a href="#rreth-nesh" className="text-gray-300 hover:text-[var(--color-gold)] transition-colors">
                  Rreth Nesh
                </a>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-lg font-semibold mb-4 text-[var(--color-gold)]">Shërbimet</h4>
            <ul className="space-y-2 text-sm text-gray-300">
              <li>Paketa Udhëtimi</li>
              <li>Rezervime Hoteli</li>
              <li>Fluturime</li>
              <li>Turne Private</li>
              <li>Transfer Aeroporti</li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-lg font-semibold mb-4 text-[var(--color-gold)]">Kontakti</h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start space-x-3">
                <MapPin className="w-5 h-5 text-[var(--color-gold)] flex-shrink-0 mt-0.5" />
                <span className="text-gray-300">Prishtinë, Kosovë</span>
              </li>
              <li className="flex items-center space-x-3">
                <Phone className="w-5 h-5 text-[var(--color-gold)]" />
                <a href="tel:+38344123456" className="text-gray-300 hover:text-[var(--color-gold)] transition-colors">
                  +383 44 123 456
                </a>
              </li>
              <li className="flex items-center space-x-3">
                <Mail className="w-5 h-5 text-[var(--color-gold)]" />
                <a
                  href="mailto:info@edonatravel.com"
                  className="text-gray-300 hover:text-[var(--color-gold)] transition-colors"
                >
                  info@edonatravel.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-gray-700 text-center text-sm text-gray-400">
          <p>&copy; {currentYear} Edona Travel. Të gjitha të drejtat e rezervuara.</p>
        </div>
      </div>
    </footer>
  );
};
