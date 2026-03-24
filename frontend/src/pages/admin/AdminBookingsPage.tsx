import { useBookings, useUpdateBookingStatus } from '@/hooks/useBooking';
import { Spinner } from '@/components/ui/Spinner';
import { Button } from '@/components/ui/Button';
import { showToast } from '@/components/ui/Toast';
import { Calendar, User, Mail, Phone, CheckCircle, XCircle, Clock } from 'lucide-react';
import { formatPrice } from '@/utils/formatPrice';
import { useState } from 'react';

export const AdminBookingsPage = () => {
  const { data: bookings, isLoading } = useBookings();
  const updateStatus = useUpdateBookingStatus();
  const [expandedId, setExpandedId] = useState<number | null>(null);

  const handleStatusUpdate = async (id: number, status: 'confirmed' | 'cancelled') => {
    try {
      await updateStatus.mutateAsync({ id, status });
      showToast(`Statusi u përditësua në ${status}`, 'success');
    } catch (error) {
      showToast('Gabim në përditësimin e statusit', 'error');
    }
  };

  const getPaymentStatusBadge = (status: string) => {
    const badges = {
      paid: 'bg-green-100 text-green-800',
      pending: 'bg-amber-100 text-amber-800',
      failed: 'bg-red-100 text-red-800',
      refunded: 'bg-gray-100 text-gray-800',
    };
    return badges[status as keyof typeof badges] || badges.pending;
  };

  const getBookingStatusBadge = (status: string) => {
    const badges = {
      confirmed: 'bg-green-100 text-green-800',
      pending: 'bg-amber-100 text-amber-800',
      cancelled: 'bg-red-100 text-red-800',
    };
    return badges[status as keyof typeof badges] || badges.pending;
  };

  if (isLoading) {
    return (
      <div className="flex justify-center py-20">
        <Spinner size="lg" />
      </div>
    );
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-3xl font-bold text-[var(--color-navy)]">Menaxho Rezervimet</h1>
        <div className="text-sm text-gray-600">
          Totali: <span className="font-semibold">{bookings?.length || 0}</span> rezervime
        </div>
      </div>

      <div className="bg-white rounded-lg shadow-md overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-50 border-b border-gray-200">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Ref No.
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Klienti
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Oferta
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Data e Udhëtimit
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Udhëtarë
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Totali
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Statusi
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Data
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Veprime
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {bookings?.map((booking) => (
              <>
                <tr
                  key={booking.id}
                  className="hover:bg-gray-50 cursor-pointer"
                  onClick={() => setExpandedId(expandedId === booking.id ? null : booking.id)}
                >
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm font-mono font-semibold text-[var(--color-navy)]">
                      {booking.booking_ref}
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="text-sm font-medium text-gray-900">{booking.customer_name}</div>
                    <div className="text-xs text-gray-500">{booking.customer_email}</div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="text-sm text-gray-900">
                      {booking.offer?.flag} {booking.offer?.destination}
                    </div>
                    <div className="text-xs text-gray-500">{booking.offer?.title}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-900">
                      {new Date(booking.travel_date).toLocaleDateString('sq-AL')}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-900">
                      {booking.num_adults + booking.num_children}
                    </div>
                    <div className="text-xs text-gray-500">
                      ({booking.num_adults}A + {booking.num_children}F)
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm font-bold text-[var(--color-navy)]">
                      {formatPrice(booking.total_amount, booking.currency)}
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="space-y-1">
                      <span
                        className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getPaymentStatusBadge(
                          booking.payment_status
                        )}`}
                      >
                        {booking.payment_status}
                      </span>
                      <span
                        className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getBookingStatusBadge(
                          booking.booking_status
                        )}`}
                      >
                        {booking.booking_status}
                      </span>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-900">
                      {new Date(booking.created_at).toLocaleDateString('sq-AL')}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                    <div className="flex gap-2">
                      {booking.booking_status !== 'confirmed' && booking.payment_status === 'paid' && (
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={(e) => {
                            e.stopPropagation();
                            handleStatusUpdate(booking.id, 'confirmed');
                          }}
                        >
                          <CheckCircle className="w-4 h-4 text-green-600" />
                        </Button>
                      )}
                      {booking.booking_status !== 'cancelled' && (
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={(e) => {
                            e.stopPropagation();
                            if (window.confirm('A jeni të sigurt që dëshironi të anuloni?')) {
                              handleStatusUpdate(booking.id, 'cancelled');
                            }
                          }}
                        >
                          <XCircle className="w-4 h-4 text-red-600" />
                        </Button>
                      )}
                    </div>
                  </td>
                </tr>

                {/* Expanded Details Row */}
                {expandedId === booking.id && (
                  <tr>
                    <td colSpan={9} className="px-6 py-4 bg-gray-50">
                      <div className="grid grid-cols-2 gap-6">
                        <div>
                          <h4 className="font-semibold text-sm text-[var(--color-navy)] mb-3">
                            Informacioni i Klientit
                          </h4>
                          <div className="space-y-2 text-sm">
                            <div className="flex items-center space-x-2">
                              <User className="w-4 h-4 text-gray-400" />
                              <span>{booking.customer_name}</span>
                            </div>
                            <div className="flex items-center space-x-2">
                              <Mail className="w-4 h-4 text-gray-400" />
                              <a href={`mailto:${booking.customer_email}`} className="text-blue-600 hover:underline">
                                {booking.customer_email}
                              </a>
                            </div>
                            <div className="flex items-center space-x-2">
                              <Phone className="w-4 h-4 text-gray-400" />
                              <a href={`tel:${booking.customer_phone}`} className="text-blue-600 hover:underline">
                                {booking.customer_phone}
                              </a>
                            </div>
                          </div>
                        </div>

                        <div>
                          <h4 className="font-semibold text-sm text-[var(--color-navy)] mb-3">
                            Detaje Shtesë
                          </h4>
                          <div className="space-y-2 text-sm">
                            {booking.special_requests && (
                              <div>
                                <span className="text-gray-600">Kërkesa Speciale:</span>
                                <p className="text-gray-900 mt-1">{booking.special_requests}</p>
                              </div>
                            )}
                            {booking.stripe_payment_intent && (
                              <div>
                                <span className="text-gray-600">Stripe Intent:</span>
                                <p className="text-gray-900 font-mono text-xs mt-1">{booking.stripe_payment_intent}</p>
                              </div>
                            )}
                          </div>
                        </div>
                      </div>
                    </td>
                  </tr>
                )}
              </>
            ))}
          </tbody>
        </table>

        {bookings?.length === 0 && (
          <div className="text-center py-12 text-gray-600">
            Asnjë rezervim për momentin.
          </div>
        )}
      </div>
    </div>
  );
};
