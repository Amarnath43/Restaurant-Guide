export interface RestaurantSummary {
  id: string;
  name: string;
  address: string;
  rating: number | null;
  userRatingCount: number | null;
  priceLevel: string | null;
  openNow: boolean | null;
  cuisineType: string | null;
  location: {
    lat: number;
    lng: number;
  };
  photoRef: string | null;
}

export interface RestaurantDetail extends RestaurantSummary {
  phoneNumber: string | null;
  website: string | null;
  weekdayDescriptions: string[];
  photoRefs: string[];
  timezone: string;
}

export interface LocationOption {
  key: string;
  label: string;
}