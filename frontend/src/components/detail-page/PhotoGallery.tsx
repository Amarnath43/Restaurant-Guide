import { ImageOff } from 'lucide-react';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselPrevious,
  CarouselNext,
} from '@/components/ui/carousel';
import { getPhotoUrl } from '@/utils/photos';
import { PHOTO_WIDTH } from '@/utils/photos';

interface PhotoGalleryProps {
  photoRefs: string[];
  altText: string;
}

export function PhotoGallery({ photoRefs, altText }: PhotoGalleryProps) {
  if (photoRefs.length === 0) {
    return (
      <div className="mt-6 flex h-80 w-full items-center justify-center rounded-2xl bg-gray-100 text-gray-300">
        <ImageOff size={32} />
      </div>
    );
  }

  return (
    <Carousel
      opts={{ align: 'start', loop: false }}
      className="group/gallery mt-6"
    >
      <CarouselContent className="-ml-3">
        {photoRefs.map((ref, i) => (
          <CarouselItem key={ref} className="basis-[82%] pl-3 md:basis-[380px] lg:basis-[420px]">
            <div className="h-72 overflow-hidden rounded-2xl md:h-96">
              <img
                src={getPhotoUrl(ref, PHOTO_WIDTH.GALLERY)}
                alt={i === 0 ? altText : ''}
                className="h-full w-full object-cover transition-transform duration-300 hover:scale-[1.03]"
              />
            </div>
          </CarouselItem>
        ))}
      </CarouselContent>

      {photoRefs.length > 1 && (
        <>
          <CarouselPrevious className="left-2 hidden opacity-0 transition-opacity group-hover/gallery:opacity-100 md:flex" />
          <CarouselNext className="right-2 hidden opacity-0 transition-opacity group-hover/gallery:opacity-100 md:flex" />
        </>
      )}
    </Carousel>
  );
}