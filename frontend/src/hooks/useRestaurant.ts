import { useQuery } from '@tanstack/react-query';
import { fetchRestaurantById } from '../services/api';

export function useRestaurant(id: string | undefined) {
  return useQuery({
    queryKey: ['restaurant', id],
    queryFn: () => fetchRestaurantById(id as string),
    enabled: Boolean(id), // don't fetch without a real id from the route param
  });
}