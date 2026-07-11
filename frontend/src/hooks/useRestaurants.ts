import { useQuery } from '@tanstack/react-query';
import { fetchRestaurants } from '../services/api';

export function useRestaurants(filters: { location?: string; cuisine?: string }) {
  return useQuery({
    queryKey: ['restaurants', filters.location, filters.cuisine],
    queryFn: () => fetchRestaurants(filters),
    enabled: Boolean(filters.location), // don't fetch until a location is actually set
    staleTime: 60_000, 
  });
}