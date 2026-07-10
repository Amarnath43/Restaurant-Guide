import { Search, List as ListIcon, Map as MapIcon } from 'lucide-react';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Switch } from '@/components/ui/switch';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import type { LocationOption } from '@/types/restaurant';

export const CUISINES: Record<string, string> = {
  indian: 'Indian',
  italian: 'Italian',
  chinese: 'Chinese',
  japanese: 'Japanese',
  mexican: 'Mexican',
  cafe: 'Café',
  bar: 'Bar',
};

export const RATING_OPTIONS = [
  { value: '4.5', label: '4.5 +' },
  { value: '4', label: '4.0 +' },
  { value: '3', label: '3.0 +' },
];

interface FilterBarProps {
  search: string;
  onSearchChange: (value: string) => void;
  cuisine: string;
  onCuisineChange: (value: string) => void;
  location: string;
  onLocationChange: (value: string) => void;
  locationOptions: LocationOption[];
  rating: string;
  onRatingChange: (value: string) => void;
  openNow: boolean;
  onOpenNowChange: (value: boolean) => void;
  view: 'list' | 'map';
  onViewChange: (value: 'list' | 'map') => void;
}

export function FilterBar({
  search,
  onSearchChange,
  cuisine,
  onCuisineChange,
  location,
  onLocationChange,
  locationOptions,
  rating,
  onRatingChange,
  openNow,
  onOpenNowChange,
  view,
  onViewChange,
}: FilterBarProps) {
  return (
    <div className="sticky top-0 z-10 border-b border-gray-200 bg-white/95 backdrop-blur-sm">
      <div className="mx-auto max-w-6xl px-6 py-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-3">
            <div className="relative">
              <Search
                size={15}
                className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
              />
              <Input
                value={search}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder="Search restaurants..."
                className="w-56 pl-9"
              />
            </div>

            <Select value={cuisine} onValueChange={(value) => onCuisineChange(value ?? '')}>
              <SelectTrigger className="w-32 capitalize sm:w-40">
                <SelectValue placeholder="All cuisines" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="">All cuisines</SelectItem>
                {Object.entries(CUISINES).map(([value, label]) => (
                  <SelectItem key={value} value={value} className="capitalize">
                    {label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Select value={location} onValueChange={(value) => onLocationChange(value ?? '')}>
              <SelectTrigger className="w-28 capitalize sm:w-40">
                <SelectValue placeholder="Location" />
              </SelectTrigger>
              <SelectContent>
                {locationOptions.map((opt) => (
                  <SelectItem key={opt.key} value={opt.key} className="capitalize">
                    {opt.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Select value={rating} onValueChange={(value) => onRatingChange(value ?? '')}>
              <SelectTrigger className="w-28 sm:w-40">
                <SelectValue placeholder="Any rating">
                  {rating ? RATING_OPTIONS.find((opt) => opt.value === rating)?.label : 'Any rating'}
                </SelectValue>
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="">Any rating</SelectItem>
                {RATING_OPTIONS.map((opt) => (
                  <SelectItem key={opt.value} value={opt.value}>
                    {opt.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            <div className="flex items-center gap-2">
              <Switch checked={openNow} onCheckedChange={onOpenNowChange} />
              <span className="text-sm text-gray-700">Open now</span>
            </div>
          </div>

          <Tabs value={view} onValueChange={(v) => onViewChange(v as 'list' | 'map')}>
            <TabsList>
              <TabsTrigger value="list" className="gap-1.5">
                <ListIcon size={14} />
                List
              </TabsTrigger>
              <TabsTrigger value="map" className="gap-1.5">
                <MapIcon size={14} />
                Map
              </TabsTrigger>
            </TabsList>
          </Tabs>
        </div>
      </div>
    </div>
  );
}