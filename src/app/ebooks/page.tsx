
'use client';

import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { BookOpen, ShoppingCart } from "lucide-react";
import Image from 'next/image';
import Link from 'next/link';
import { Badge } from "@/components/ui/badge";

const ebooks = [
  {
    title: "Mis 10 recetas más virales",
    description: "Las 10 recetas que más han triunfado en mis redes sociales, ¡ahora en un formato cómodo y práctico para que las tengas siempre a mano!",
    price: "4,95€",
    image: "https://natirecetascaseras.com/wp-content/uploads/2024/05/Ebook-10-recetas-virales-de-Nati-Recetas-Caseras-1.png",
    href: "https://payhip.com/b/eu14Y",
    dataAiHint: "viral recipes ebook"
  },
  {
    title: "Mis 10 recetas para enamorar",
    description: "10 recetas para crear momentos inolvidables en pareja. Platos sencillos, elegantes y con ese toque especial que dice ‘te quiero’.",
    price: "4,95€",
    image: "https://natirecetascaseras.com/wp-content/uploads/2024/05/Ebook-10-recetas-para-enamorar-de-Nati-Recetas-Caseras-1.png",
    href: "https://payhip.com/b/5ko1N",
    dataAiHint: "romantic recipes ebook"
  },
  {
    title: "Pack Ahorro: 2 E-books",
    description: "Llévate los dos e-books ‘Mis 10 recetas más virales’ y ‘Mis 10 recetas para enamorar’ a un precio especial. ¡20 recetas para triunfar!",
    price: "7,95€",
    originalPrice: "9,90€",
    image: "https://natirecetascaseras.com/wp-content/uploads/2024/05/Pack-Ahorro-2-ebooks-de-Nati-Recetas-Caseras-1.png",
    href: "https://payhip.com/b/uiKUy",
    dataAiHint: "recipe ebook bundle",
    badge: "¡Oferta!"
  },
  {
    title: "7 Recetas de mis mejores panes caseros",
    description: "Descubre mi pasión por la masa madre y el pan recién hecho. Te enseño mis panes preferidos, desde un pan de soda hasta uno de remolacha que te sorprenderá.",
    price: "2,95€",
    image: "https://natirecetascaseras.wordpress.com/wp-content/uploads/2022/06/e-books-7-recetas-de-panes-caseros-1-3.jpg",
    href: "https://payhip.com/b/eu14Y",
    dataAiHint: "homemade bread ebook"
  },
  {
    title: "Conservas: 15 Recetas para sorprender",
    description: "Un ebook muy útil con recetas básicas para aprovechar al máximo cada producto. Prepara galletas, bizcochos y masas deliciosas. ¡Te va a encantar!",
    price: "3,95€",
    image: "https://natirecetascaseras.wordpress.com/wp-content/uploads/2025/08/conservas.webp",
    href: "https://payhip.com/b/5ko1N",
    dataAiHint: "preserves recipes ebook"
  },
  {
    title: "7 Recetas en freidora de aire Cosori",
    description: "Sácale el máximo partido a tu freidora de aire con 7 recetas sencillas, crujientes y deliciosas. ¡Cocina más sano y sin complicaciones!",
    price: "3,95€",
    image: "https://natirecetascaseras.wordpress.com/wp-content/uploads/2024/11/7-recetas-en-freidora-de-aire-cosori.jpg",
    href: "https://payhip.com/b/uiKUy",
    dataAiHint: "air fryer recipes ebook"
  },
];

export default function EbooksPage() {
  return (
    <div className="animate-fade-in-up">
      <div className="text-center mb-12">
        <div className="mx-auto bg-primary/10 p-4 rounded-full w-fit mb-4">
            <BookOpen className="w-12 h-12 text-primary" />
        </div>
        <h1 className="text-4xl font-bold text-foreground">Mis E-books</h1>
        <p className="text-xl text-muted-foreground mt-2">Joyas culinarias llenas de trucos y sabor, listas para descargar.</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {ebooks.map((ebook) => (
          <Card key={ebook.title} className="overflow-hidden rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 flex flex-col group">
            <div className="relative">
                <Link href={ebook.href} target="_blank" rel="noopener noreferrer">
                    <Image 
                      src={ebook.image} 
                      alt={ebook.title} 
                      width={400} 
                      height={400} 
                      className="w-full h-auto object-cover group-hover:scale-105 transition-transform duration-300"
                      data-ai-hint={ebook.dataAiHint}
                    />
                </Link>
                {ebook.badge && (
                    <Badge 
                      variant="default" 
                      className="absolute top-3 right-3 bg-destructive text-destructive-foreground"
                    >
                      {ebook.badge}
                    </Badge>
                )}
            </div>
            <CardContent className="p-6 flex-grow flex flex-col">
              <h3 className="text-xl font-bold text-foreground mb-2">{ebook.title}</h3>
              <p className="text-muted-foreground text-sm mb-4 flex-grow">{ebook.description}</p>
              <div className="flex items-baseline gap-2 justify-end mb-6">
                {ebook.originalPrice && (
                    <p className="text-lg text-muted-foreground line-through">{ebook.originalPrice}</p>

                )}
                <p className="text-3xl font-bold text-primary">{ebook.price}</p>
              </div>
              <Button asChild className="w-full mt-auto">
                <a href={ebook.href} target="_blank" rel="noopener noreferrer">
                  <ShoppingCart className="mr-2 h-4 w-4" />
                  ¡Lo quiero!
                </a>
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
