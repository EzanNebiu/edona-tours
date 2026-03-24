import { useOffers } from '@/hooks/useOffers';
import { useDestinations } from '@/hooks/useDestinations';
import { useBookings } from '@/hooks/useBooking';
import { Spinner } from '@/components/ui/Spinner';
import { Package, MapPin, Calendar, TrendingUp, Star, Globe } from 'lucide-react';
import { Link } from 'react-router-dom';

export const AdminDashboard = () => {
  const { data: offers, isLoading: offersLoading } = useOffers();
  const { data: destinations, isLoading: destinationsLoading } = useDestinations();
  const { data: bookings, isLoading: bookingsLoading } = useBookings();

  const isLoading = offersLoading || destinationsLoading || bookingsLoading;

  const activeOffers = offers?.filter((o) => o.is_active).length || 0;
  const featuredOffers = offers?.filter((o) => o.is_featured).length || 0;
  const activeDestinations = destinations?.filter((d) => d.is_active).length || 0;
  const featuredDestinations = destinations?.filter((d) => d.is_featured).length || 0;
  const totalBookings = bookings?.length || 0;
  const confirmedBookings = bookings?.filter((b) => b.booking_status === 'confirmed').length || 0;

  const stats = [
    { 
      icon: '📦',
      iconComponent: Package,
      label: 'Ofertat Aktive', 
      value: activeOffers, 
      total: offers?.length || 0,
      color: 'bg-gradient-to-br from-blue-500 to-blue-600',
      link: '/admin/offers'
    },
    { 
      icon: '📍',
      iconComponent: MapPin,
      label: 'Destinacionet Aktive', 
      value: activeDestinations, 
      total: destinations?.length || 0,
      color: 'bg-gradient-to-br from-green-500 to-green-600',
      link: '/admin/destinations'
    },
    { 
      icon: '📅',
      iconComponent: Calendar,
      label: 'Total Rezervime', 
      value: totalBookings, 
      total: confirmedBookings,
      color: 'bg-gradient-to-br from-purple-500 to-purple-600',
      link: '/admin/bookings'
    },
    { 
      icon: '📈',
      iconComponent: TrendingUp,
      label: 'Rezervime Konfirmuar', 
      value: confirmedBookings, 
      total: totalBookings,
      color: 'bg-gradient-to-br from-orange-500 to-orange-600',
      link: '/admin/bookings'
    },
  ];

  if (isLoading) {
    return (
      <div className="flex justify-center items-center py-20">
        <Spinner size="lg" />
      </div>
    );
  }

  return (
    <div>
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-[var(--color-navy)] mb-2" style={{ fontFamily: 'var(--font-family-heading)' }}>
          Dashboard
        </h1>
        <p className="text-gray-600">Mirë se erdhët në panelin e administrimit të Edona Travel</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {stats.map((stat, index) => {
          const IconComponent = stat.iconComponent;
          return (
            <Link 
              key={index} 
              to={stat.link}
              className="bg-white rounded-xl shadow-md hover:shadow-xl transition-shadow duration-300 p-6 border border-gray-100 group"
            >
              <div className="flex items-start justify-between mb-4">
                <div className={`${stat.color} w-14 h-14 rounded-xl flex items-center justify-center text-white shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                  {IconComponent ? (
                    <IconComponent className="w-8 h-8" />
                  ) : (
                    <span className="text-3xl">{stat.icon}</span>
                  )}
                </div>
                {stat.total > 0 && (
                  <span className="text-xs font-medium text-gray-500 bg-gray-100 px-2 py-1 rounded">
                    nga {stat.total}
                  </span>
                )}
              </div>
              <p className="text-gray-600 text-sm mb-2 font-medium">{stat.label}</p>
              <p className="text-4xl font-bold text-[var(--color-navy)]" style={{ fontFamily: 'var(--font-family-heading)' }}>
                {stat.value}
              </p>
            </Link>
          );
        })}
      </div>

      {/* Additional Stats Row */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        {/* Featured Content */}
        <div className="bg-white rounded-xl shadow-md p-6 border border-gray-100">
          <div className="flex items-center gap-3 mb-4">
            <div className="bg-gradient-to-br from-yellow-400 to-yellow-500 w-12 h-12 rounded-lg flex items-center justify-center shadow-lg">
              <span className="text-2xl">⭐</span>
            </div>
            <h3 className="text-lg font-semibold text-[var(--color-navy)]">Përmbajtje e Zgjedhur</h3>
          </div>
          <div className="space-y-3">
            <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
              <span className="text-sm text-gray-600">Ofertat e Zgjedhura</span>
              <span className="text-lg font-bold text-[var(--color-navy)]">{featuredOffers}</span>
            </div>
            <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
              <span className="text-sm text-gray-600">Destinacionet e Zgjedhura</span>
              <span className="text-lg font-bold text-[var(--color-navy)]">{featuredDestinations}</span>
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="bg-gradient-to-br from-[var(--color-navy)] to-[var(--color-blue)] rounded-xl shadow-md p-6 text-white">
          <div className="flex items-center gap-3 mb-4">
            <div className="bg-white/20 w-12 h-12 rounded-lg flex items-center justify-center backdrop-blur">
              <span className="text-2xl">🌐</span>
            </div>
            <h3 className="text-lg font-semibold">Veprime të Shpejta</h3>
          </div>
          <div className="space-y-2">
            <Link 
              to="/admin/offers" 
              className="block p-3 bg-white/10 hover:bg-white/20 rounded-lg transition-colors backdrop-blur"
            >
              <span className="text-sm font-medium">➕ Shto Ofertë të Re</span>
            </Link>
            <Link 
              to="/admin/destinations" 
              className="block p-3 bg-white/10 hover:bg-white/20 rounded-lg transition-colors backdrop-blur"
            >
              <span className="text-sm font-medium">🗺️ Shto Destinacion të Ri</span>
            </Link>
            <Link 
              to="/admin/bookings" 
              className="block p-3 bg-white/10 hover:bg-white/20 rounded-lg transition-colors backdrop-blur"
            >
              <span className="text-sm font-medium">📅 Shiko Rezervimet</span>
            </Link>
          </div>
        </div>
      </div>

      {/* Recent Activity */}
      <div className="bg-white rounded-xl shadow-md p-6 border border-gray-100">
        <h2 className="text-xl font-semibold text-[var(--color-navy)] mb-4">
          Përmbledhje e Sistemit
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="p-4 bg-blue-50 rounded-lg border border-blue-100">
            <p className="text-sm text-blue-600 font-medium mb-1">Total Oferta</p>
            <p className="text-2xl font-bold text-blue-700">{offers?.length || 0}</p>
          </div>
          <div className="p-4 bg-green-50 rounded-lg border border-green-100">
            <p className="text-sm text-green-600 font-medium mb-1">Total Destinacione</p>
            <p className="text-2xl font-bold text-green-700">{destinations?.length || 0}</p>
          </div>
          <div className="p-4 bg-purple-50 rounded-lg border border-purple-100">
            <p className="text-sm text-purple-600 font-medium mb-1">Total Rezervime</p>
            <p className="text-2xl font-bold text-purple-700">{bookings?.length || 0}</p>
          </div>
        </div>
      </div>
    </div>
  );
};
