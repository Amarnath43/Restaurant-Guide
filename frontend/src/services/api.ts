import axios from 'axios';
import type { RestaurantSummary, RestaurantDetail, LocationOption } from '../types/restaurant';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

export const api = axios.create({
  baseURL: API_BASE_URL,
});

export async function fetchRestaurants(filters: {
  location?: string;
  cuisine?: string;
}): Promise<RestaurantSummary[]> {
  const response = await api.get<RestaurantSummary[]>('/restaurants', {
    params: filters,
  });
  return response.data;
}

export async function fetchRestaurantById(id: string): Promise<RestaurantDetail> {
  const response = await api.get<RestaurantDetail>(`/restaurants/${id}`);
  return response.data;
}

export async function fetchLocations(): Promise<LocationOption[]> {
  const response = await api.get<LocationOption[]>('/locations');
  return response.data;
}