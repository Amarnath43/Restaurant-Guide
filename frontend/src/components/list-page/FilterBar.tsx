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
import { CUISINE_FILTER_OPTIONS } from '@/constants/cuisines';
import { RATING_OPTIONS } from '@/constants/ratings';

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
      <div className="mx-auto max-w-6xl px-6 py-3 sm:py-4">
        <div className="flex flex-col gap-2 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between sm:gap-3">
          <div className="flex flex-col gap-2 sm:flex sm:flex-wrap sm:items-center sm:gap-3 sm:!flex-row">
            {/* Row 1 on mobile: Search + Location */}
            <div className="grid grid-cols-[1.4fr_1fr] gap-2">
              <div className="relative">
                <Search
                  size={13}
                  className="pointer-events-none absolute left-2.5 top-1/2 -translate-y-1/2 text-gray-400 sm:left-3 sm:size-[15px]"
                />
                <Input
                  value={search}
                  onChange={(e) => onSearchChange(e.target.value)}
                  placeholder="Search restaurants..."
                  className="h-9 w-full py-1 pl-8 text-xs sm:h-9 sm:w-56 sm:py-2 sm:pl-9 sm:text-sm"
                />
              </div>

              <Select value={location} onValueChange={(value) => onLocationChange(value ?? '')}>
                <SelectTrigger className="h-8 w-full py-1! px-2! text-xs! capitalize sm:h-9 sm:w-40 sm:py-2! sm:px-2.5! sm:text-sm!">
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
            </div>

            {/* Row 2 on mobile: Cuisine + Rating + Open Now */}
            <div className="grid grid-cols-3 gap-2">
              <Select value={cuisine} onValueChange={(value) => onCuisineChange(value ?? '')}>
                <SelectTrigger className="h-8 w-full py-1! px-2! text-xs! capitalize sm:h-9 sm:w-40 sm:py-2! sm:px-2.5! sm:text-sm!">
                  <SelectValue placeholder="All cuisines" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="">All cuisines</SelectItem>
                  {Object.entries(CUISINE_FILTER_OPTIONS).map(([value, label]) => (
                    <SelectItem key={value} value={value} className="capitalize">
                      {label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>

              <Select value={rating} onValueChange={(value) => onRatingChange(value ?? '')}>
                <SelectTrigger className="h-8 w-full py-1! px-2! text-xs! sm:h-9 sm:w-40 sm:py-2! sm:px-2.5! sm:text-sm!">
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

              <div className="flex items-center gap-1.5 sm:gap-2">
                <Switch
                  checked={openNow}
                  onCheckedChange={onOpenNowChange}
                  className="scale-90 sm:scale-100"
                />
                <span className="whitespace-nowrap text-xs text-gray-700 sm:text-sm">Open now</span>
              </div>
            </div>
          </div>

          <Tabs value={view} onValueChange={(v) => onViewChange(v as 'list' | 'map')}>
            <TabsList className="h-8 sm:h-9">
              <TabsTrigger value="list" className="gap-1.5 text-xs sm:text-sm">
                <ListIcon size={13} className="sm:size-[14px]" />
                List
              </TabsTrigger>
              <TabsTrigger value="map" className="gap-1.5 text-xs sm:text-sm">
                <MapIcon size={13} className="sm:size-[14px]" />
                Map
              </TabsTrigger>
            </TabsList>
          </Tabs>
        </div>
      </div>
    </div>
  );
}