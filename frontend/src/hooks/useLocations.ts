import { useQuery } from '@tanstack/react-query';
import { fetchLocations } from '../services/api';

export function useLocations() {
  return useQuery({
    queryKey: ['locations'],
    queryFn: fetchLocations,
    staleTime: Infinity, // locations basically never change — fetch once per session, never refetch
  });
}