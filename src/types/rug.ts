export interface RugSizeOption {
  sizeLabel: string; // e.g. "5' x 8'", "8' x 10'"
  dimensionsFt: string;
  dimensionsCm: string;
  price: number;
  originalPrice?: number;
  inStock: boolean;
}

export interface ArtisanStory {
  name: string;
  village: string;
  experienceYears: number;
  photoUrl: string;
  quote: string;
  story: string;
}

export interface RugSpecifications {
  knotDensity: string;
  pileHeight: string;
  origin: string;
  technique: string;
  shape: 'Rectangular' | 'Round' | 'Runner' | 'Square' | 'Organic';
}

export interface Rug {
  id: string;
  name: string;
  sku: string;
  collection: string;
  category: 'Living Room' | 'Bedroom' | 'Dining Room' | 'Hallway & Runners' | 'Entryway' | 'Luxury Silk';
  style: 'Modern' | 'Traditional' | 'Contemporary' | 'Transitional' | 'Minimalist' | 'Bohemian';
  weaveType: 'Hand-Knotted' | 'Hand-Tufted' | 'Flatweave' | 'Kilim';
  material: string;
  colors: string[];
  sizes: RugSizeOption[];
  images: string[];
  description: string;
  features: string[];
  specifications: RugSpecifications;
  artisanStory?: ArtisanStory;
  isReadyToShip: boolean;
  isBestseller?: boolean;
  isNewArrival?: boolean;
  rating: number;
  reviewsCount: number;
}

export interface CollectionItem {
  id: string;
  name: string;
  tagline: string;
  description: string;
  image: string;
  itemCount: number;
  link: string;
}

export interface RoomCategory {
  name: string;
  count: string;
  image: string;
  key: string;
}

export interface FilterState {
  searchQuery: string;
  category: string;
  style: string[];
  weaveType: string[];
  material: string[];
  color: string[];
  size: string[];
  readyToShipOnly: boolean;
  minPrice: number;
  maxPrice: number;
  sortBy: 'featured' | 'price-asc' | 'price-desc' | 'rating' | 'newest';
}

