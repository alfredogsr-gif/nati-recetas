
'use client';

import Image from 'next/image';
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ShoppingCart, BookUp } from "lucide-react";
import type { Ebook } from '@/lib/ebooks';

interface EbookCardProps {
  ebook: Ebook;
  showPrice?: boolean;
}

export function EbookCard({ ebook, showPrice = false }: EbookCardProps) {
  return (
    <Card key={ebook.title} className="overflow-hidden rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 flex flex-col group">
      <div className="relative">
        <a href={ebook.href} target="_blank" rel="noopener noreferrer">
          <Image 
            src={ebook.image} 
            alt={ebook.title} 
            width={400} 
            height={400} 
            className="w-full h-auto object-cover group-hover:scale-105 transition-transform duration-300"
            data-ai-hint={ebook.dataAiHint}
          />
        </a>
      </div>
      <CardContent className="p-6 flex-grow flex flex-col">
        <h3 className="text-xl font-bold text-foreground mb-2">{ebook.title}</h3>
        <p className="text-muted-foreground text-sm mb-4 flex-grow">{ebook.description}</p>
        
        {showPrice && ebook.price && (
          <div className="flex items-baseline justify-end mb-6">
            <p className="text-3xl font-bold text-primary">{ebook.price}</p>
          </div>
        )}

        <Button asChild className="w-full mt-auto">
          <a href={ebook.href} target="_blank" rel="noopener noreferrer">
            {showPrice ? (
                <><ShoppingCart className="mr-2 h-4 w-4" />¡Lo quiero!</>
            ) : (
                <><BookUp className="mr-2 h-4 w-4" />Leer ahora</>
            )}
          </a>
        </Button>
      </CardContent>
    </Card>
  );
}
