
'use client';

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Coffee, Cake, UtensilsCrossed, Soup, Salad, Fish, Beef, Sandwich } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { Badge } from "@/components/ui/badge";
import { ArrowRight } from 'lucide-react';

const categories = [
  {
    name: "Desayunos",
    description: "Empieza el día con energía.",
    icon: <Coffee className="w-6 h-6 text-primary" />,
    image: "https://placehold.co/400x300.png",
    dataAiHint: "breakfast toast coffee",
    newRecipes: 13,
    totalRecipes: 45,
    href: "/categories/desayunos"
  },
  {
    name: "Almuerzos",
    description: "Recetas deliciosas para el mediodía.",
    icon: <UtensilsCrossed className="w-6 h-6 text-primary" />,
    image: "https://placehold.co/400x300.png",
    dataAiHint: "grilled salmon asparagus",
    newRecipes: 31,
    totalRecipes: 123,
    href: "/categories/almuerzos"
  },
  {
    name: "Cenas",
    description: "Ideas ligeras y sabrosas para la noche.",
    icon: <Soup className="w-6 h-6 text-primary" />,
    image: "https://placehold.co/400x300.png",
    dataAiHint: "light soup dinner",
    newRecipes: 29,
    totalRecipes: 98,
    href: "/categories/cenas"
  },
  {
    name: "Postres",
    description: "El toque dulce para tus comidas.",
    icon: <Cake className="w-6 h-6 text-primary" />,
    image: "https://placehold.co/400x300.png",
    dataAiHint: "chocolate cake dessert",
    newRecipes: 29,
    totalRecipes: 78,
    href: "/categories/postres"
  },
    {
    name: "Ensaladas",
    description: "Opciones frescas y saludables.",
    icon: <Salad className="w-6 h-6 text-primary" />,
    image: "https://placehold.co/400x300.png",
    dataAiHint: "fresh caesar salad",
    newRecipes: 10,
    totalRecipes: 55,
    href: "/categories/ensaladas"
  },
  {
    name: "Pescados",
    description: "Delicias del mar fáciles de preparar.",
    icon: <Fish className="w-6 h-6 text-primary" />,
    image: "https://placehold.co/400x300.png",
    dataAiHint: "grilled sea bass",
    newRecipes: 11,
    totalRecipes: 42,
    href: "/categories/pescados"
  },
  {
    name: "Carnes",
    description: "Platos contundentes y llenos de sabor.",
    icon: <Beef className="w-6 h-6 text-primary" />,
    image: "https://placehold.co/400x300.png",
    dataAiHint: "roasted beef steak",
    newRecipes: 9,
    totalRecipes: 88,
    href: "/categories/carnes"
  },
  {
    name: "Tapas y Aperitivos",
    description: "Pequeños bocados para abrir el apetito.",
    icon: <Sandwich className="w-6 h-6 text-primary" />,
    image: "https://placehold.co/400x300.png",
    dataAiHint: "spanish tapas platter",
    newRecipes: 11,
    totalRecipes: 67,
    href: "/categories/tapas-y-aperitivos"
  },
];

export default function CategoriesPage() {
  return (
    <div className="animate-fade-in-up">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-foreground">Explora por Categoría</h1>
        <p className="text-xl text-muted-foreground mt-2">¡A cotillear!</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
        {categories.map((category) => (
          <Link href={category.href} key={category.name} className="group">
            <Card className="overflow-hidden rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 h-full flex flex-col">
              <div className="relative">
                <Image 
                  src={category.image} 
                  alt={category.name} 
                  width={400} 
                  height={200} 
                  className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                  data-ai-hint={category.dataAiHint}
                />
                <Badge 
                  variant="default" 
                  className="absolute top-3 right-3 bg-primary/90 backdrop-blur-sm"
                >
                  ✨ {category.newRecipes} Nuevas
                </Badge>
              </div>
              <CardHeader>
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        {category.icon}
                        <CardTitle className="text-xl font-bold">{category.name}</CardTitle>
                    </div>
                    <Badge variant="secondary" className="text-sm">{category.totalRecipes}</Badge>
                </div>
              </CardHeader>
              <CardContent className="flex-grow">
                <p className="text-muted-foreground">{category.description}</p>
              </CardContent>
              <div className="p-6 pt-0">
                <Button className="w-full group-hover:bg-accent group-hover:text-accent-foreground transition-colors">
                  Ver recetas <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                </Button>
              </div>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  );
}
