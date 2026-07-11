export interface RestaurantSummary {
  id: string;
  name: string;
  address: string;
  rating: number | null;
  userRatingCount: number | null;
  cuisineType: string | null;
  priceLevel: string | null;
  openNow: boolean | null;
  location: {
    lat: number;
    lng: number;
  };
  // Raw Google resource name, e.g. "places/{placeId}/photos/{photoId}" —
  // NOT a fetchable URL. The frontend builds the <img> src itself:
  //   `https://places.googleapis.com/v1/${photoRef}/media?maxWidthPx=400&key=${VITE_GOOGLE_PHOTO_API_KEY}`
  // using a separate, HTTP-referrer-restricted browser API key (never the
  // backend's server-side key). No backend proxy route for this by design.
  photoRef: string | null;
}

export interface RestaurantDetail extends RestaurantSummary {
  phoneNumber: string | null;
  website: string | null;
  weekdayDescriptions: string[];
  photoRefs: string[];
  timezone: string;
}


// --- Raw shapes returned by Google Places API (New) ---
// Only the fields we actually request via FieldMask are typed here.

export interface GooglePlaceRaw {
  id: string;
  displayName?: { text: string; languageCode?: string };
  formattedAddress?: string;
  rating?: number;
  userRatingCount?: number;
  primaryType?: string;
  priceLevel?: string; // e.g. "PRICE_LEVEL_MODERATE"
  currentOpeningHours?: {
    openNow?: boolean;
    weekdayDescriptions?: string[];
  };
  location?: { latitude: number; longitude: number };
  photos?: { name: string }[];
  internationalPhoneNumber?: string;
  websiteUri?: string;
}

export interface NearbySearchResponse {
  places?: GooglePlaceRaw[];
}