export interface Destination {
  id: number;
  name: string;
  country: string;
  flag: string;
  region: string;
  image_url: string;
  offer_title: string;
  offer_description: string;
  offer_duration_nights: number;
  offer_duration_days: number;
  offer_price_from: number;
  currency: string;
  is_featured: boolean;
  is_active: boolean;
  sort_order: number;
  created_at: string;
  updated_at: string;
}

export interface DestinationFormData {
  name: string;
  country: string;
  flag: string;
  region: string;
  image?: FileList;
  offer_title: string;
  offer_description: string;
  offer_duration_nights: number;
  offer_duration_days: number;
  offer_price_from: number;
  currency: string;
  is_featured: boolean;
  is_active: boolean;
}
