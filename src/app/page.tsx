import Link from 'next/link';
import { books, categories } from '@/lib/data';
import type { BookCategory } from '@/lib/types';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { BookCard } from '@/components/book-card';
import { FeaturedBooks } from '@/components/featured-books';

export default function Home({
  searchParams,
}: {
  searchParams: { category?: BookCategory };
}) {
  const currentCategory = searchParams.category;

  const featuredBooks = books.filter((book) => book.featured);

  const filteredBooks = currentCategory
    ? books.filter((book) => book.category === currentCategory)
    : books;

  const allCategories: ['All', ...BookCategory[]] = ['All', ...categories];

  return (
    <>
      <section className="w-full py-12 md:py-24 lg:py-32 bg-card">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col items-center space-y-4 text-center">
            <h1 className="font-headline text-4xl md:text-6xl font-bold tracking-tighter text-accent">
              Discover Africa Through Books
            </h1>
            <p className="max-w-[700px] text-foreground/80 md:text-xl">
              Explore the rich tapestry of African stories, from its vibrant
              cultures to its complex history.
            </p>
          </div>
          <div className="mt-8 flex justify-center gap-2 md:gap-4 flex-wrap">
            {allCategories.map((cat) => (
              <Button
                key={cat}
                variant={
                  (currentCategory === cat || (!currentCategory && cat === 'All'))
                    ? 'default'
                    : 'outline'
                }
                asChild
                className="transition-all"
              >
                <Link href={cat === 'All' ? '/' : `/?category=${cat}`}>
                  {cat}
                </Link>
              </Button>
            ))}
          </div>
        </div>
      </section>

      {!currentCategory && (
        <section className="w-full py-12 md:py-24">
          <div className="container px-4 md:px-6">
            <h2 className="font-headline text-3xl md:text-4xl font-bold tracking-tight mb-8 text-center">
              Featured Selection
            </h2>
            <FeaturedBooks books={featuredBooks} />
          </div>
        </section>
      )}

      <section
        id="books"
        className={cn(
          'w-full py-12 md:py-24',
          !currentCategory && 'bg-card'
        )}
      >
        <div className="container px-4 md:px-6">
          <h2 className="font-headline text-3xl md:text-4xl font-bold tracking-tight mb-8 text-center">
            {currentCategory || 'All Books'}
          </h2>
          {filteredBooks.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 md:gap-8">
              {filteredBooks.map((book) => (
                <BookCard key={book.id} book={book} />
              ))}
            </div>
          ) : (
            <p className="text-center text-muted-foreground">
              No books found in this category.
            </p>
          )}
        </div>
      </section>
    </>
  );
}
