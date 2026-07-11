import axios from 'axios';
import { getLocationCenter, getTimezoneForCoords } from '../constants/location.js';
import { getCuisineType } from '../constants/cusineTypes.js';
import { NEARBY_SEARCH_FIELD_MASK, PLACE_DETAILS_FIELD_MASK } from '../constants/fieldMasks.js';
import type {
  GooglePlaceRaw,
  NearbySearchResponse,
  RestaurantDetail,
  RestaurantSummary,
} from '../types/restaurant.js';

const PLACES_API_BASE = 'https://places.googleapis.com/v1/places';
const DEFAULT_RADIUS_METERS = 5000;

function getApiKey(): string {
  const key = process.env.GOOGLE_PLACES_API_KEY;
  if (!key) {
    throw new Error('GOOGLE_PLACES_API_KEY is not set in environment variables');
  }
  return key;
}

function mapToSummary(place: GooglePlaceRaw): RestaurantSummary {
  return {
    id: place.id,
    name: place.displayName?.text ?? 'Unknown',
    address: place.formattedAddress ?? '',
    rating: place.rating ?? null,
    userRatingCount: place.userRatingCount ?? null,
    priceLevel: place.priceLevel ?? null,
    openNow: place.currentOpeningHours?.openNow ?? null,
    cuisineType: place.primaryType ?? null,
    location: {
      lat: place.location?.latitude ?? 0,
      lng: place.location?.longitude ?? 0,
    },
    photoRef: place.photos?.[0]?.name ?? null,
  };
}

function mapToDetail(place: GooglePlaceRaw): RestaurantDetail {
  const lat = place.location?.latitude ?? 0;
  const lng = place.location?.longitude ?? 0;

  return {
    ...mapToSummary(place),
    phoneNumber: place.internationalPhoneNumber ?? null,
    website: place.websiteUri ?? null,
    weekdayDescriptions: place.currentOpeningHours?.weekdayDescriptions ?? [],
    photoRefs: place.photos?.map((p) => p.name) ?? [],
    timezone: getTimezoneForCoords(lat, lng),
  };
}

/**
 * Fetches up to 20 restaurants near a location using Nearby Search (New).
 * Location and cuisine are native Nearby Search params (locationRestriction,
 * includedTypes). Rating and openNow aren't supported as Nearby Search
 * filters, so they're applied client-side in ListPage's useMemo instead.
 */
export async function getRestaurants(filters: {
  location?: string | undefined;
  cuisine?: string | undefined;
}): Promise<RestaurantSummary[]> {
  const center = getLocationCenter(filters.location);
  const includedType = getCuisineType(filters.cuisine);

  const response = await axios.post<NearbySearchResponse>(
    `${PLACES_API_BASE}:searchNearby`,
    {
      locationRestriction: {
        circle: {
          center: { latitude: center.lat, longitude: center.lng },
          radius: DEFAULT_RADIUS_METERS,
        },
      },
      maxResultCount: 20,
      includedPrimaryTypes: includedType ? [includedType] : ['restaurant'],
    },
    {
      headers: {
        'Content-Type': 'application/json',
        'X-Goog-Api-Key': getApiKey(),
        'X-Goog-FieldMask': NEARBY_SEARCH_FIELD_MASK,
      },
    }
  );

  return (response.data.places ?? []).map(mapToSummary);
}

/**
 * Fetches full details for a single restaurant using its Google place_id.
 */
export async function getRestaurantById(placeId: string): Promise<RestaurantDetail> {
  const response = await axios.get<GooglePlaceRaw>(`${PLACES_API_BASE}/${encodeURIComponent(placeId)}`, {
    headers: {
      'X-Goog-Api-Key': getApiKey(),
      'X-Goog-FieldMask': PLACE_DETAILS_FIELD_MASK,
    },
  });

  return mapToDetail(response.data);
}