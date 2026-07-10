export const NEARBY_SEARCH_FIELD_MASK = [
  'places.id',
  'places.displayName',
  'places.formattedAddress',
  'places.rating',
  'places.userRatingCount',
  'places.priceLevel',
  'places.primaryType',
  'places.currentOpeningHours.openNow',
  'places.location',
  'places.photos',
].join(',');

export const PLACE_DETAILS_FIELD_MASK = [
  'id',
  'displayName',
  'formattedAddress',
  'rating',
  'userRatingCount',
  'priceLevel',
  'primaryType',
  'currentOpeningHours.openNow',
  'currentOpeningHours.weekdayDescriptions',
  'location',
  'photos',
  'internationalPhoneNumber',
  'websiteUri',
].join(',');