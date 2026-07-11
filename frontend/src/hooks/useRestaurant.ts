import { useQuery } from '@tanstack/react-query';
import { fetchRestaurantById } from '../services/api';

export function useRestaurant(id: string | undefined) {
  return useQuery({
    queryKey: ['restaurant', id],
    queryFn: () => fetchRestaurantById(id as string),
    enabled: Boolean(id), // don't fetch without a real id from the route param
    staleTime: 60_000, // cache for 1 minute, then refetch if the user navigates back to this page
  });
}