import { Link, Outlet, useNavigate } from 'react-router-dom';
import { useAuthStore } from '@/store/authStore';
import { useLogout } from '@/hooks/useAuth';
import { Button } from '@/components/ui/Button';
import { LayoutDashboard, Package, MapPin, Calendar, LogOut } from 'lucide-react';
import { useEffect } from 'react';

export const AdminLayout = () => {
  const { isAuthenticated } = useAuthStore();
  const navigate = useNavigate();
  const { mutate: logout } = useLogout();

  useEffect(() => {
    if (!isAuthenticated) {
      navigate('/admin/login');
    }
  }, [isAuthenticated, navigate]);

  if (!isAuthenticated) {
    return null;
  }

  const navItems = [
    { icon: <LayoutDashboard className="w-5 h-5" />, label: 'Dashboard', path: '/admin' },
    { icon: <Package className="w-5 h-5" />, label: 'Ofertat', path: '/admin/offers' },
    { icon: <MapPin className="w-5 h-5" />, label: 'Destinacionet', path: '/admin/destinations' },
    { icon: <Calendar className="w-5 h-5" />, label: 'Rezervimet', path: '/admin/bookings' },
  ];

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Top Bar */}
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <h1
              className="text-2xl font-semibold"
              style={{ fontFamily: 'var(--font-family-heading)' }}
            >
              Edona <span className="text-[var(--color-gold)]">Travel</span>
            </h1>
            <span className="text-sm text-gray-500">Admin Panel</span>
          </div>
          <Button variant="ghost" size="sm" onClick={() => logout()}>
            <LogOut className="w-4 h-4 mr-2" />
            Dil
          </Button>
        </div>
      </header>

      <div className="flex">
        {/* Sidebar */}
        <aside className="w-64 bg-white min-h-[calc(100vh-73px)] shadow-sm">
          <nav className="p-4 space-y-2">
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className="flex items-center space-x-3 px-4 py-3 rounded-lg text-gray-700 hover:bg-[var(--color-light)] hover:text-[var(--color-navy)] transition-colors"
              >
                {item.icon}
                <span className="font-medium">{item.label}</span>
              </Link>
            ))}
          </nav>
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
};
