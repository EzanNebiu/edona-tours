export interface Offer {
  id: number;
  title: string;
  destination: string;
  country: string;
  flag: string;
  description: string;
  image_url: string;
  duration_nights: number;
  duration_days: number;
  price_from: number;
  currency: string;
  badge?: string;
  badge_type?: 'hot' | 'default' | 'luxury';
  is_featured: boolean;
  is_active: boolean;
  sort_order: number;
  created_at: string;
  updated_at: string;
}

export interface OfferFormData {
  title: string;
  destination: string;
  country: string;
  flag: string;
  description: string;
  image?: FileList;
  duration_nights: number;
  duration_days: number;
  price_from: number;
  currency: string;
  badge?: string;
  badge_type?: 'hot' | 'default' | 'luxury';
  is_featured: boolean;
  is_active: boolean;
}
