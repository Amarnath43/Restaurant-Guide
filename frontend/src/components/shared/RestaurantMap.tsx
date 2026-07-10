import { useState } from 'react';
import { Map, Marker, InfoWindow } from '@vis.gl/react-google-maps';
import type { RestaurantSummary } from '@/types/restaurant';

const DEFAULT_CENTER = { lat: 59.3293, lng: 18.0686 }; // Stockholm fallback

interface RestaurantMapProps {
  restaurants: RestaurantSummary[];
  height?: number;
  onSelect?: (id: string) => void;
}

export function RestaurantMap({ restaurants, height = 480, onSelect }: RestaurantMapProps) {
  const [activeId, setActiveId] = useState<string | null>(null);

  if (restaurants.length === 0) {
    return (
      <div
        className="flex w-full items-center justify-center rounded-lg border border-gray-200 bg-gray-50 text-sm text-gray-400"
        style={{ height }}
      >
        No restaurants to show on the map
      </div>
    );
  }

  const center =
    restaurants.length === 1
      ? restaurants[0].location
      : {
          lat: restaurants.reduce((sum, r) => sum + r.location.lat, 0) / restaurants.length,
          lng: restaurants.reduce((sum, r) => sum + r.location.lng, 0) / restaurants.length,
        };

  const active = restaurants.find((r) => r.id === activeId);

  return (
    <div className="overflow-hidden rounded-lg border border-gray-200" style={{ height }}>
      <Map
        defaultCenter={center ?? DEFAULT_CENTER}
        defaultZoom={restaurants.length === 1 ? 15 : 13}
        gestureHandling="greedy"
        disableDefaultUI={false}
      >
        {restaurants.map((r) => (
          <Marker
            key={r.id}
            position={r.location}
            onClick={() => setActiveId(r.id)}
          />
        ))}

        {active && (
          <InfoWindow position={active.location} onCloseClick={() => setActiveId(null)}>
            <div className="p-1">
              <p className="text-sm font-semibold text-gray-900">{active.name}</p>
              {active.rating !== null && (
                <p className="text-xs text-gray-500">★ {active.rating.toFixed(1)}</p>
              )}
              {onSelect && (
                <button
                  onClick={() => onSelect(active.id)}
                  className="mt-1 text-xs font-medium text-blue-600 hover:underline"
                >
                  View details →
                </button>
              )}
            </div>
          </InfoWindow>
        )}
      </Map>
    </div>
  );
}