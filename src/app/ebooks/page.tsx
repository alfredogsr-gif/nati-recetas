
'use client';

import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { BookOpen, ShoppingCart } from "lucide-react";
import { storeEbooks } from '@/lib/ebooks';
import { EbookCard } from "@/components/ebook-card";

export default function EbooksPage() {
  return (
    <div className="animate-fade-in-up">
      <div className="text-center mb-12">
        <div className="mx-auto bg-primary/10 p-4 rounded-full w-fit mb-4">
            <BookOpen className="w-12 h-12 text-primary" />
        </div>
        <h1 className="text-4xl font-bold text-foreground">Tienda de E-books</h1>
        <p className="text-xl text-muted-foreground mt-2">Joyas culinarias llenas de trucos y sabor, listas para descargar.</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {storeEbooks.map((ebook) => (
          <EbookCard key={ebook.id} ebook={ebook} showPrice />
        ))}
      </div>
    </div>
  );
}
