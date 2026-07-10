import { Search } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { RestaurantCard } from './RestaurantCard';
import type { RestaurantSummary } from '@/types/restaurant';

interface RestaurantListProps {
  restaurants: RestaurantSummary[];
  onSelect: (id: string) => void;
}

export function RestaurantList({ restaurants, onSelect }: RestaurantListProps) {
  if (restaurants.length === 0) {
    return (
      <Card className="py-16 text-center">
        <Search size={28} className="mx-auto mb-3 text-gray-300" />
        <p className="font-medium text-gray-900">No restaurants found</p>
        <p className="mt-1 text-sm text-gray-500">Try adjusting your filters.</p>
      </Card>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {restaurants.map((restaurant) => (
        <RestaurantCard
          key={restaurant.id}
          restaurant={restaurant}
          onClick={() => onSelect(restaurant.id)}
        />
      ))}
    </div>
  );
}