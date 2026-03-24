import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Phone, Mail } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { cn } from '@/utils/cn';

export const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { href: '/', label: 'Kryefaqja' },
    { href: '/ofertat', label: 'Ofertat' },
    { href: '/destinacionet', label: 'Destinacionet' },
    { href: '#rreth-nesh', label: 'Rreth Nesh' },
    { href: '#kontakti', label: 'Kontakti' },
  ];

  const isActive = (href: string) => location.pathname === href;

  return (
    <nav
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
        isScrolled
          ? 'bg-[var(--color-navy)]/95 backdrop-blur-md shadow-lg'
          : 'bg-[var(--color-navy)]/92 backdrop-blur-md'
      )}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-3">
            <img
              src="/logo.png"
              alt="Edona Travel"
              className="h-12 w-auto"
              onError={(e) => {
                e.currentTarget.style.display = 'none';
              }}
            />
            <span className="text-2xl font-semibold text-white" style={{ fontFamily: 'var(--font-family-heading)' }}>
              Edona <span className="text-[var(--color-gold)]">Travel</span>
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-8">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                to={link.href}
                className={cn(
                  'text-sm font-medium transition-colors duration-200',
                  isActive(link.href)
                    ? 'text-[var(--color-gold)]'
                    : 'text-white hover:text-[var(--color-gold)]'
                )}
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* CTA Button */}
          <div className="hidden lg:block">
            <Button variant="primary" size="sm" onClick={() => window.location.href = '#kontakti'}>
              Kontaktoni Tani
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="lg:hidden text-white p-2"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="lg:hidden bg-[var(--color-navy)] border-t border-[var(--color-gold)]/20">
          <div className="px-4 py-6 space-y-4">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                to={link.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className={cn(
                  'block py-2 text-base font-medium transition-colors',
                  isActive(link.href)
                    ? 'text-[var(--color-gold)]'
                    : 'text-white hover:text-[var(--color-gold)]'
                )}
              >
                {link.label}
              </Link>
            ))}
            <Button variant="primary" size="sm" className="w-full" onClick={() => window.location.href = '#kontakti'}>
              Kontaktoni Tani
            </Button>
          </div>
        </div>
      )}
    </nav>
  );
};
