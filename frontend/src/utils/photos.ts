const PHOTO_API_KEY = import.meta.env.VITE_GOOGLE_PHOTO_API_KEY;

export function getPhotoUrl(photoRef: string, maxWidth = 800): string {
  return `https://places.googleapis.com/v1/${photoRef}/media?maxWidthPx=${maxWidth}&key=${PHOTO_API_KEY}`;
}

export const PHOTO_WIDTH = { CARD: 400, GALLERY: 1000 } as const;