/* ─── Tipos compartidos para alojamientos ─── */

export interface ListingImage {
  id: string;
  url: string;
  alt: string;
  isMain: boolean;
}

export interface HostInfo {
  name: string;
  avatar: string;
  isSuperhost: boolean;
  yearsHosting: number;
  totalReviews: number;
  joinedDate: string;
}

export interface Amenity {
  id: string;
  icon: string;
  label: string;
  category: string;
  isHighlighted: boolean;
}

export interface Review {
  id: string;
  userName: string;
  userAvatar: string;
  date: string;
  text: string;
  rating: number;
}

export interface SleepingArrangement {
  label: string;
  beds: { type: string; count: number }[];
  imageUrl?: string;
}

export interface Listing {
  id: string;
  slug: string;
  title: string;
  description: string;
  location: string;
  city: string;
  country: string;
  destination: string;
  coordinates: { lat: number; lng: number };
  images: ListingImage[];
  pricePerNight: number;
  currency: string;
  rating: number;
  reviewCount: number;
  maxGuests: number;
  bedrooms: number;
  beds: number;
  bathrooms: number;
  isSuperhost: boolean;
  isGuestFavorite: boolean;
  tags: string[];
  host: HostInfo;
  amenities: Amenity[];
  sleepingArrangements: SleepingArrangement[];
  reviews: Review[];
  cancellationPolicy: string;
  houseRules: string[];
  safetyItems: string[];
}

export interface SearchCriteria {
  destination: string;
  checkIn?: string;
  checkOut?: string;
  guests: number;
}

export interface FilterState {
  minPrice?: number;
  maxPrice?: number;
  amenities: string[];
}

export interface Experience {
  id: string;
  title: string;
  imageUrl: string;
  category: string;
}

export interface CategorySection {
  id: string;
  title: string;
  listings: string[];
}