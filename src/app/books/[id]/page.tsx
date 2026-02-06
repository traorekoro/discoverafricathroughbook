import { books } from '@/lib/data';
import { notFound } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { ArrowLeft, ShoppingCart } from 'lucide-react';
import { Separator } from '@/components/ui/separator';

export async function generateStaticParams() {
  return books.map((book) => ({
    id: book.id,
  }));
}

export default function BookDetailPage({ params }: { params: { id: string } }) {
  const book = books.find((b) => b.id === params.id);

  if (!book) {
    notFound();
  }

  return (
    <div className="container py-8 md:py-12">
      <Button variant="ghost" asChild className="mb-8">
        <Link href="/#books">
          <ArrowLeft className="mr-2 h-4 w-4" />
          Retour à la liste
        </Link>
      </Button>
      <div className="grid md:grid-cols-3 lg:grid-cols-2 gap-8 lg:gap-12">
        <div className="lg:col-span-1 md:col-span-1">
          <div className="sticky top-24">
            <Image
              src={book.imageUrl}
              alt={`Cover of ${book.title}`}
              width={500}
              height={750}
              className="w-full h-auto rounded-lg shadow-xl object-cover aspect-[2/3]"
              data-ai-hint={book.imageHint}
            />
          </div>
        </div>
        <div className="md:col-span-2 lg:col-span-1">
          <Badge variant="secondary" className="mb-2">
            {book.category}
          </Badge>
          <h1 className="font-headline text-4xl md:text-5xl font-bold tracking-tight text-accent">
            {book.title}
          </h1>
          <p className="mt-2 text-xl text-muted-foreground font-semibold">
            par {book.author}
          </p>
          <p className="mt-1 text-md text-muted-foreground">Origine : {book.country}</p>

          <Separator className="my-6" />

          <div className="space-y-6 text-foreground/90 text-lg leading-relaxed">
            <h2 className="font-headline text-2xl font-bold">Résumé</h2>
            <p>{book.shortDescription}</p>
            <h2 className="font-headline text-2xl font-bold">À propos du livre</h2>
            <p>{book.fullDescription}</p>
          </div>

          <Button size="lg" asChild className="mt-8 w-full md:w-auto">
            <a href={book.purchaseLink} target="_blank" rel="noopener noreferrer">
              <ShoppingCart className="mr-2 h-5 w-5" />
              Acheter ce livre
            </a>
          </Button>
        </div>
      </div>
    </div>
  );
}
