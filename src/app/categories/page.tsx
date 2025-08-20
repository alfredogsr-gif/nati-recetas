
'use client';

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Zap, HeartPulse, IceCream, Globe, Vegan, WheatOff, CookingPot, DollarSign, Drumstick } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { Badge } from "@/components/ui/badge";
import { ArrowRight } from 'lucide-react';

const categories = [
  {
    name: "Pollo",
    description: "Recetas con el ingrediente estrella.",
    icon: <Drumstick className="w-6 h-6 text-primary" />,
    image: "https://placehold.co/400x300.png",
    dataAiHint: "roast chicken",
    newRecipes: 1,
    totalRecipes: 1,
    href: "/categories/pollo"
  },
  {
    name: "Saludables",
    description: "Cuídate sin renunciar al sabor.",
    icon: <HeartPulse className="w-6 h-6 text-primary" />,
    image: "https://placehold.co/400x300.png",
    dataAiHint: "healthy quinoa salad",
    newRecipes: 0,
    totalRecipes: 0,
    href: "/categories/saludable"
  },
  {
    name: "Postres",
    description: "El toque dulce que no puede faltar.",
    icon: <IceCream className="w-6 h-6 text-primary" />,
    image: "https://placehold.co/400x300.png",
    dataAiHint: "chocolate lava cake",
    newRecipes: 0,
    totalRecipes: 0,
    href: "/categories/postre"
  },
  {
    name: "Internacional",
    description: "Viaja por el mundo desde tu cocina.",
    icon: <Globe className="w-6 h-6 text-primary" />,
    image: "https://placehold.co/400x300.png",
    dataAiHint: "thai green curry",
    newRecipes: 1,
    totalRecipes: 1,
    href: "/categories/cocina-italiana"
  },
  {
    name: "Veganas",
    description: "Recetas 100% vegetales.",
    icon: <Vegan className="w-6 h-6 text-primary" />,
    image: "https://placehold.co/400x300.png",
    dataAiHint: "vegan lentil soup",
    newRecipes: 0,
    totalRecipes: 0,
    href: "/categories/vegano"
  },
  {
    name: "Sin Gluten",
    description: "Deliciosas opciones para celíacos.",
    icon: <WheatOff className="w-6 h-6 text-primary" />,
    image: "https://placehold.co/400x300.png",
    dataAiHint: "gluten free bread",
    newRecipes: 0,
    totalRecipes: 0,
    href: "/categories/sin-gluten"
  },
  {
    name: "Tradicional",
    description: "Los sabores de toda la vida.",
    icon: <CookingPot className="w-6 h-6 text-primary" />,
    image: "https://placehold.co/400x300.png",
    dataAiHint: "traditional spanish paella",
    newRecipes: 0,
    totalRecipes: 0,
    href: "/categories/tradicional"
  },
  {
    name: "Económicas",
    description: "Platos deliciosos sin gastar de más.",
    icon: <DollarSign className="w-6 h-6 text-primary" />,
    image: "https://placehold.co/400x300.png",
    dataAiHint: "budget friendly meal",
    newRecipes: 0,
    totalRecipes: 0,
    href: "/categories/economicas"
  },
];

export default function CategoriesPage() {
  return (
    <div className="animate-fade-in-up">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-foreground">Explora por Categoría</h1>
        <p className="text-xl text-muted-foreground mt-2">Encuentra la receta perfecta para cada ocasión.</p>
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
                 {category.newRecipes > 0 && <Badge 
                  variant="default" 
                  className="absolute top-3 right-3 bg-primary/90 backdrop-blur-sm"
                >
                  ✨ {category.newRecipes} Nuevas
                </Badge>}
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
