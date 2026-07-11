import { Star, ImageOff } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import type { RestaurantSummary } from '@/types/restaurant';
import { getPhotoUrl } from '@/utils/photos';
import { PRICE_LEVEL_MAP } from '@/utils/price_level';
import {PHOTO_WIDTH} from '@/utils/photos';

const CUISINE_LABELS: Record<string, string> = {
  indian_restaurant: 'Indian',
  italian_restaurant: 'Italian',
  chinese_restaurant: 'Chinese',
  japanese_restaurant: 'Japanese',
  mexican_restaurant: 'Mexican',
  cafe: 'Café',
  bar: 'Bar',
};

function formatCuisineType(type: string | null): string {
  if (!type) return 'Restaurant';
  return CUISINE_LABELS[type] ?? type.replace(/_/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase());
}

interface RestaurantCardProps {
  restaurant: RestaurantSummary;
  onClick: () => void;
}

export function RestaurantCard({ restaurant, onClick }: RestaurantCardProps) {
  const priceLevel = restaurant.priceLevel ? PRICE_LEVEL_MAP[restaurant.priceLevel] : null;

  return (
    <Card
  className="flex h-full cursor-pointer flex-col overflow-hidden py-0 transition-all hover:-translate-y-0.5 hover:shadow-md"
  onClick={onClick}
>
  <div className="flex h-44 w-full items-center justify-center overflow-hidden bg-gray-100 text-gray-300">
    {restaurant.photoRef ? (
      <img src={getPhotoUrl(restaurant.photoRef, PHOTO_WIDTH.CARD)} alt={restaurant.name} className="h-full w-full object-cover" />
    ) : (
      <ImageOff size={24} />
    )}
  </div>

  <div className="flex flex-1 flex-col p-4">
    <div className="mb-1 flex items-center justify-between">
      <Badge variant="secondary">{formatCuisineType(restaurant.cuisineType)}</Badge>
      {restaurant.rating !== null && (
        <span className="inline-flex items-center gap-1 text-sm font-medium text-gray-900">
          <Star size={14} className="fill-yellow-400 text-yellow-400" />
          {restaurant.rating.toFixed(1)}
          {restaurant.userRatingCount !== null && (
            <span className="font-normal text-gray-400">({restaurant.userRatingCount})</span>
          )}
        </span>
      )}
    </div>

    <h3 className="line-clamp-2 text-base font-semibold text-gray-900">{restaurant.name}</h3>
    <p className="mt-0.5 line-clamp-2 text-xs text-gray-500">{restaurant.address}</p>

    <div className="mt-auto flex items-center justify-between pt-3">
      {restaurant.openNow !== null && (
        <Badge variant={restaurant.openNow ? 'default' : 'secondary'}>
          {restaurant.openNow ? 'Open now' : 'Closed'}
        </Badge>
      )}
      {priceLevel !== null && (
        <span className="font-mono text-sm text-gray-500">
          <span className="text-gray-900">{'$'.repeat(priceLevel)}</span>
          {'$'.repeat(4 - priceLevel)}
        </span>
      )}
    </div>
  </div>
</Card>
  );
}