
'use client';

import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { PartyPopper, CakeSlice, Carrot, Snowflake, Sandwich, Fish } from 'lucide-react';
import Link from 'next/link';

const appetizerCategories = [
  {
    name: "Canapés Salados",
    description: "Pequeños bocados llenos de sabor para empezar cualquier celebración.",
    icon: <Fish className="w-8 h-8 text-primary" />,
    href: "#",
    comingSoon: true,
  },
  {
    name: "Canapés Dulces",
    description: "El toque goloso en formato mini. Ideales para postres o meriendas.",
    icon: <CakeSlice className="w-8 h-8 text-primary" />,
    href: "#",
    comingSoon: true,
  },
  {
    name: "Veganos y Vegetarianos",
    description: "Opciones deliciosas y creativas para todos, sin ingredientes de origen animal.",
    icon: <Carrot className="w-8 h-8 text-primary" />,
    href: "#",
    comingSoon: true,
  },
  {
    name: "Especial Navidad",
    description: "Las estrellas de tus fiestas. Ideas para sorprender en las fechas más especiales.",
    icon: <Snowflake className="w-8 h-8 text-primary" />,
    href: "#",
    comingSoon: true,
  },
   {
    name: "Aperitivos Caseros",
    description: "Más allá del canapé. Picoteo variado para abrir boca con mucho estilo.",
    icon: <Sandwich className="w-8 h-8 text-primary" />,
    href: "#",
    comingSoon: true,
  },
];

export default function AppetizersPage() {
  return (
    <div className="animate-fade-in-up">
      <div className="text-center mb-12">
        <div className="mx-auto bg-primary/10 p-4 rounded-full w-fit mb-4">
            <PartyPopper className="w-12 h-12 text-primary" />
        </div>
        <h1 className="text-4xl font-bold text-foreground">Aperitivos y Canapés</h1>
        <p className="text-xl text-muted-foreground mt-2">El arte de empezar con buen pie. ¡Aquí tienes ideas para todos los gustos!</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {appetizerCategories.map((category) => (
          <Card key={category.name} className="flex flex-col text-center hover:shadow-xl transition-shadow duration-300 rounded-2xl">
            <CardHeader>
              <div className="mx-auto bg-muted p-4 rounded-full w-fit mb-2">
                {category.icon}
              </div>
              <CardTitle>{category.name}</CardTitle>
            </CardHeader>
            <CardContent className="flex-grow">
              <CardDescription>{category.description}</CardDescription>
              {category.comingSoon && (
                <div className="mt-4">
                  <p className="text-sm font-semibold text-primary animate-pulse">¡Próximamente!</p>
                </div>
              )}
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
