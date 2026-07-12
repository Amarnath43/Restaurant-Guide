import { useMemo, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { Header } from '@/components/shared/Header';
import { FilterBar } from '@/components/list-page/FilterBar';
import { RestaurantList } from '@/components/list-page/RestaurantList';
import { RestaurantMap } from '@/components/shared/RestaurantMap';
import { useRestaurants } from '@/hooks/useRestaurants';
import { useLocations } from '@/hooks/useLocations';
import { Footer } from '@/components/shared/Footer';
import { RestaurantCardSkeleton } from '@/components/list-page/RestaurantCardSkeleton';
import { Skeleton } from '@/components/ui/skeleton';
import { AlertCircle } from 'lucide-react';

const DEFAULT_LOCATION = 'stockholm';

export default function ListPage() {
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();

  const search = searchParams.get('q') ?? '';
  const cuisine = searchParams.get('cuisine') ?? '';
  const location = searchParams.get('location') ?? DEFAULT_LOCATION;
  const rating = searchParams.get('rating') ?? '';
  const openNow = searchParams.get('openNow') === 'true';
  const view = (searchParams.get('view') as 'list' | 'map') ?? 'list';

  function updateParam(key: string, value: string) {
    setSearchParams((prev) => {
      const next = new URLSearchParams(prev);
      if (!value) {
        next.delete(key);
      } else {
        next.set(key, value);
      }
      return next;
    });
  }

  const { data: locations = [], isError: isLocationsError } = useLocations();
  const { data: restaurants = [], isLoading, isError } = useRestaurants({ location, cuisine });

  const filtered = useMemo(() => {
    return restaurants.filter((r) => {
      if (rating && (r.rating ?? 0) < Number(rating)) return false;
      if (openNow && r.openNow !== true) return false;
      if (search && !r.name.toLowerCase().includes(search.toLowerCase())) return false;
      return true;
    });
  }, [restaurants, rating, openNow, search]);

  useEffect(() => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
}, [location, cuisine, rating, openNow]);

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="border-b border-gray-200 bg-white">
        <div className="mx-auto max-w-6xl px-3 py-2">
          <Header />
        </div>
      </div>

      <FilterBar
        search={search}
        onSearchChange={(v) => updateParam('q', v)}
        cuisine={cuisine}
        onCuisineChange={(v) => updateParam('cuisine', v)}
        location={location}
        onLocationChange={(v) => updateParam('location', v)}
        locationOptions={locations}
        rating={rating}
        onRatingChange={(v) => updateParam('rating', v)}
        openNow={openNow}
        onOpenNowChange={(v) => updateParam('openNow', String(v))}
        view={view}
        onViewChange={(v) => updateParam('view', v)}
      />
      {isLocationsError && (
        <div className="mx-auto max-w-6xl px-6 pt-3">
          <div className="flex items-center gap-2 rounded-md border border-red-200 bg-red-50 px-3 py-2 text-xs text-red-700">
            <AlertCircle size={14} className="shrink-0" />
            Couldn't load city list — showing default only.
          </div>
        </div>
      )}

      <div className="mx-auto max-w-6xl px-6 py-6">
        {isLoading && (<>
          <Skeleton className="mb-4 h-4 w-32" />
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 6 }).map((_, i) => (
              <RestaurantCardSkeleton key={`skeleton-${i}`} />
            ))}
          </div>
        </>)}
        {isError && (
          <p className="text-sm text-red-600">Something went wrong loading restaurants. Please try again.</p>
        )}

        {!isLoading && !isError && (
          <>
            <p className="mb-4 text-sm text-gray-500">
              {filtered.length} {filtered.length === 1 ? 'restaurant' : 'restaurants'} found
            </p>

            {view === 'list' ? (
              <RestaurantList restaurants={filtered} onSelect={(id) => navigate(`/restaurants/${id}`)} />
            ) : (
              <RestaurantMap restaurants={filtered} onSelect={(id) => navigate(`/restaurants/${id}`)} />
            )}
          </>
        )}
      </div>
      <Footer />
    </div>
  );
}