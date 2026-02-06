import type { Book } from '@/lib/types';
import Image from 'next/image';
import Link from 'next/link';
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';
import { Badge } from './ui/badge';

type BookCardProps = {
  book: Book;
};

export function BookCard({ book }: BookCardProps) {
  return (
    <Card className="flex flex-col overflow-hidden h-full transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
      <CardHeader className="p-0 relative">
        <Link href={`/books/${book.id}`} className="block overflow-hidden">
          <Image
            src={book.imageUrl}
            alt={`Cover of ${book.title}`}
            width={400}
            height={600}
            className="w-full h-auto object-cover aspect-[2/3] transition-transform duration-300 group-hover:scale-105"
            data-ai-hint={book.imageHint}
          />
        </Link>
      </CardHeader>
      <CardContent className="p-4 flex-1 flex flex-col">
        <Badge variant="secondary" className="w-fit mb-2">
          {book.category}
        </Badge>
        <CardTitle className="font-headline text-xl mb-1 leading-tight">
          <Link
            href={`/books/${book.id}`}
            className="hover:text-primary transition-colors"
          >
            {book.title}
          </Link>
        </CardTitle>
        <p className="text-sm text-muted-foreground font-semibold mb-2">{book.author}</p>
        <p className="text-sm text-foreground/80 flex-1 line-clamp-3">
          {book.shortDescription}
        </p>
      </CardContent>
      <CardFooter className="p-4 pt-0">
        <Button asChild className="w-full">
          <Link href={`/books/${book.id}`}>
            Voir le livre <ArrowRight className="ml-2 h-4 w-4" />
          </Link>
        </Button>
      </CardFooter>
    </Card>
  );
}
