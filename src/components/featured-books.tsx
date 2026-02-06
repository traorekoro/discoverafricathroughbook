import type { Book } from '@/lib/types';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel';
import { BookCard } from './book-card';

type FeaturedBooksProps = {
  books: Book[];
};

export function FeaturedBooks({ books }: FeaturedBooksProps) {
  return (
    <Carousel
      opts={{
        align: 'start',
        loop: true,
      }}
      className="w-full max-w-xs sm:max-w-xl md:max-w-3xl lg:max-w-5xl xl:max-w-6xl mx-auto"
    >
      <CarouselContent className="-ml-4">
        {books.map((book) => (
          <CarouselItem
            key={book.id}
            className="pl-4 sm:basis-1/2 lg:basis-1/3 xl:basis-1/4"
          >
            <div className="p-1">
              <BookCard book={book} />
            </div>
          </CarouselItem>
        ))}
      </CarouselContent>
      <CarouselPrevious className="ml-12" />
      <CarouselNext className="mr-12" />
    </Carousel>
  );
}
