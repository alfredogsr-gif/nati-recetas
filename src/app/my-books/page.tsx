
'use client';

import { useEffect, useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { BookHeart } from 'lucide-react';
import Link from 'next/link';
import { Ebook, allEbooks } from '@/lib/ebooks';
import { EbookCard } from '@/components/ebook-card';

export default function MyBooksPage() {
  const [myEbooks, setMyEbooks] = useState<Ebook[]>([]);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const storedEbookIds: string[] = JSON.parse(localStorage.getItem('myEbooks') || '[]');
    const ebooksToShow = allEbooks.filter(ebook => storedEbookIds.includes(ebook.id));
    setMyEbooks(ebooksToShow);
  }, []);

  if (!mounted) {
    // Render nothing or a loading spinner until mounted on the client
    return null;
  }
  
  if (myEbooks.length === 0) {
    return (
      <div className="flex justify-center items-center h-full animate-fade-in-up">
        <Card className="w-full max-w-md text-center shadow-lg rounded-2xl">
          <CardHeader>
            <div className="mx-auto bg-primary/10 p-4 rounded-full w-fit">
              <BookHeart className="w-12 h-12 text-primary" />
            </div>
            <CardTitle className="mt-4 text-2xl font-bold">📚 Mis E-books</CardTitle>
            <CardDescription>
              Aquí aparecerán los e-books que consigas. ¡Tu biblioteca personal de recetas!
            </CardDescription>
          </CardHeader>
          <CardContent>
            <p className="mb-6 text-muted-foreground">
              Tu estantería está vacía. ¡Consigue tu primer e-book de bienvenida o visita la tienda!
            </p>
            <Button asChild>
              <Link href="/ebooks">Ir a la tienda</Link>
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="animate-fade-in-up">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-foreground">Mis E-books</h1>
        <p className="text-xl text-muted-foreground mt-2">Tu colección personal de joyas culinarias, siempre a mano.</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {myEbooks.map((ebook) => (
          <EbookCard key={ebook.id} ebook={ebook} />
        ))}
      </div>
    </div>
  );
}
