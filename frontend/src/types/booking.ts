export interface Booking {
  id: number;
  booking_ref: string;
  offer_id: number;
  customer_name: string;
  customer_email: string;
  customer_phone: string;
  num_adults: number;
  num_children: number;
  travel_date: string;
  special_requests?: string;
  unit_price: number;
  total_amount: number;
  currency: string;
  stripe_payment_intent?: string;
  stripe_customer_id?: string;
  payment_status: 'pending' | 'paid' | 'failed' | 'refunded';
  booking_status: 'pending' | 'confirmed' | 'cancelled';
  created_at: string;
  updated_at: string;
  offer?: {
    title: string;
    destination: string;
    country: string;
    flag: string;
    image_url: string;
    duration_nights: number;
    duration_days: number;
  };
}

export interface BookingFormData {
  customer_name: string;
  customer_email: string;
  customer_phone: string;
  num_adults: number;
  num_children: number;
  travel_date: string;
  special_requests?: string;
}

export interface CreatePaymentIntentRequest extends BookingFormData {
  offer_id: number;
}

export interface CreatePaymentIntentResponse {
  clientSecret: string;
  bookingRef: string;
  totalAmount: number;
  currency: string;
  booking: Booking;
}
