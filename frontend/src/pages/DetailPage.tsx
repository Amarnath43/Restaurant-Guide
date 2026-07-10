import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, MapPin, Phone, Globe, Clock, Star, Loader2 } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { PhotoGallery } from '@/components/detail-page/PhotoGallery';
import { RestaurantMap } from '@/components/shared/RestaurantMap';
import { useRestaurant } from '@/hooks/useRestaurant';
import { getTimezoneForCoords, isToday } from '@/utils/timezone';
import logo from '@/assets/logo.png';
import { Footer } from '@/components/shared/Footer';

const PRICE_LEVEL_MAP: Record<string, number> = {
  PRICE_LEVEL_FREE: 0,
  PRICE_LEVEL_INEXPENSIVE: 1,
  PRICE_LEVEL_MODERATE: 2,
  PRICE_LEVEL_EXPENSIVE: 3,
  PRICE_LEVEL_VERY_EXPENSIVE: 4,
};

export default function DetailPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { data: restaurant, isLoading, isError } = useRestaurant(id);

 if (isLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-gray-50">
        <Loader2 className="h-8 w-8 animate-spin text-blue-600" />
      </div>
    );
  }

  if (isError || !restaurant) {
    return (
      <div className="p-8">
        <p className="text-sm text-red-600">Couldn't load this restaurant.</p>
        <Button variant="ghost" onClick={() => navigate(-1)} className="mt-4">
          <ArrowLeft size={16} /> Back to guide
        </Button>
      </div>
    );
  }

  const priceLevel = restaurant.priceLevel ? PRICE_LEVEL_MAP[restaurant.priceLevel] : null;
  const timezone = getTimezoneForCoords(restaurant.location.lat, restaurant.location.lng);

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="sticky top-0 z-10 border-b border-gray-200 bg-white/95 backdrop-blur-sm">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-3 py-2">
          <Button variant="ghost" onClick={() => navigate(-1)} className="px-2">
            <ArrowLeft size={16} />
            Back to guide
          </Button>
          <div className="flex items-center gap-2">
            <div className="flex items-center justify-center rounded-lg">
              <img src={logo} alt="TasteTrial" className="h-12 w-12" />
            </div>
            <span className="text-md font-semibold text-gray-900">TasteTrial</span>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-6xl px-6 py-8">
        <h1 className="text-3xl font-bold text-gray-900">{restaurant.name}</h1>
        <p className="mt-1 text-sm text-gray-500">{restaurant.address}</p>

        <div className="mt-4 flex flex-wrap items-center gap-4">
          {restaurant.rating !== null && (
            <span className="inline-flex items-center gap-1 text-sm font-medium text-gray-900">
              <Star size={14} className="fill-yellow-400 text-yellow-400" />
              {restaurant.rating.toFixed(1)}
              {restaurant.userRatingCount !== null && (
                <span className="font-normal text-gray-400">({restaurant.userRatingCount})</span>
              )}
            </span>
          )}
          {priceLevel !== null && (
            <span className="font-mono text-sm text-gray-500">
              <span className="text-gray-900">{'$'.repeat(priceLevel)}</span>
              {'$'.repeat(4 - priceLevel)}
            </span>
          )}
          {restaurant.openNow !== null && (
            <Badge variant={restaurant.openNow ? 'default' : 'secondary'}>
              {restaurant.openNow ? 'Open now' : 'Closed'}
            </Badge>
          )}
        </div>

        <PhotoGallery photoRefs={restaurant.photoRefs} altText={restaurant.name} />

        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
          <Card className="p-5">
            <h2 className="mb-4 text-sm font-semibold text-gray-900">Details</h2>
            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <MapPin size={16} className="mt-0.5 shrink-0 text-gray-400" />
                <span className="text-sm text-gray-700">{restaurant.address}</span>
              </div>
              {restaurant.phoneNumber && (
                <div className="flex items-start gap-3">
                  <Phone size={16} className="mt-0.5 shrink-0 text-gray-400" />
                  <span className="font-mono text-sm text-gray-700">{restaurant.phoneNumber}</span>
                </div>
              )}
              {restaurant.website && (
                <div className="flex items-start gap-3">
                  <Globe size={16} className="mt-0.5 shrink-0 text-gray-400" />
                  <a
                    href={`https://${restaurant.website.replace(/^https?:\/\//, '')}`}
                    target="_blank"
                    rel="noreferrer"
                    className="text-sm text-blue-600 hover:underline"
                  >
                    {restaurant.website}
                  </a>
                </div>
              )}
            </div>

            {restaurant.weekdayDescriptions.length > 0 && (
              <>
                <h2 className="mb-3 mt-6 flex items-center gap-2 text-sm font-semibold text-gray-900">
                  <Clock size={14} /> Hours
                </h2>
                <div className="space-y-1">
                  {restaurant.weekdayDescriptions.map((desc) => {
                    const sepIndex = desc.indexOf(': ');
                    const day = desc.slice(0, sepIndex);
                    const time = desc.slice(sepIndex + 2);
                    const today = isToday(day, timezone);
                    return (
                      <div
                        key={day}
                        className={`flex justify-between rounded-md px-2 py-1.5 text-sm ${today ? 'bg-green-50' : ''
                          }`}
                      >
                        <span className={today ? 'font-semibold text-green-700' : 'text-gray-500'}>
                          {day}
                          {today && (
                            <span className="ml-2 rounded-full bg-green-100 px-1.5 py-0.5 text-[10px] font-medium uppercase tracking-wide text-green-700">
                              Today
                            </span>
                          )}
                        </span>
                        <span
                          className={`font-mono ${today ? 'font-semibold text-green-700' : 'text-gray-900'}`}
                        >
                          {time}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </>
            )}
          </Card>

          <Card className="p-5">
            <h2 className="mb-4 text-sm font-semibold text-gray-900">Location</h2>
            <RestaurantMap restaurants={[restaurant]} height={280} />
          </Card>
        </div>
      </div>
      <Footer/>
    </div>
  );
}