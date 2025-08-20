
'use client';

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Coffee, Soup, Moon, GlassOfWine, Wind, Sandwich, LeafyGreen, CookingPot, Fish, Heart, WheatOff, CookingPot as TraditionalIcon } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { Badge } from "@/components/ui/badge";
import { ArrowRight } from 'lucide-react';

const categories = [
  {
    name: "Desayunos",
    description: "Empieza el día con energía y sabor.",
    icon: <Coffee className="w-6 h-6 text-primary" />,
    image: "https://placehold.co/400x300.png",
    dataAiHint: "healthy breakfast bowl",
    newRecipes: 0,
    totalRecipes: 0,
    href: "/categories/desayunos"
  },
  {
    name: "Comidas",
    description: "Platos completos para el mediodía.",
    icon: <Soup className="w-6 h-6 text-primary" />,
    image: "https://placehold.co/400x300.png",
    dataAiHint: "hearty lunch stew",
    newRecipes: 0,
    totalRecipes: 0,
    href: "/categories/comidas"
  },
  {
    name: "Cenas",
    description: "Ideas ligeras y deliciosas para la noche.",
    icon: <Moon className="w-6 h-6 text-primary" />,
    image: "https://placehold.co/400x300.png",
    dataAiHint: "light dinner salmon",
    newRecipes: 0,
    totalRecipes: 0,
    href: "/categories/cenas"
  },
  {
    name: "Aperitivos",
    description: "Para abrir boca y compartir con amigos.",
    icon: <GlassOfWine className="w-6 h-6 text-primary" />,
    image: "https://placehold.co/400x300.png",
    dataAiHint: "cheese board appetizer",
    newRecipes: 0,
    totalRecipes: 0,
    href: "/categories/aperitivos"
  },
  {
    name: "Ensaladas",
    description: "Opciones frescas, sanas y muy originales.",
    icon: <LeafyGreen className="w-6 h-6 text-primary" />,
    image: "https://placehold.co/400x300.png",
    dataAiHint: "fresh summer salad",
    newRecipes: 0,
    totalRecipes: 0,
    href: "/categories/ensaladas"
  },
  {
    name: "Pescados",
    description: "Recetas para disfrutar de los tesoros del mar.",
    icon: <Fish className="w-6 h-6 text-primary" />,
    image: "https://placehold.co/400x300.png",
    dataAiHint: "grilled fish herbs",
    newRecipes: 0,
    totalRecipes: 0,
    href: "/categories/pescados"
  },
  {
    name: "Panes",
    description: "El placer de hornear tu propio pan en casa.",
    icon: <Sandwich className="w-6 h-6 text-primary" />,
    image: "https://placehold.co/400x300.png",
    dataAiHint: "artisanal homemade bread",
    newRecipes: 0,
    totalRecipes: 0,
    href: "/categories/panes"
  },
  {
    name: "La familia misú",
    description: "Mis tiramisús más originales y atrevidos.",
    icon: <Heart className="w-6 h-6 text-primary" />,
    image: "https://placehold.co/400x300.png",
    dataAiHint: "gourmet tiramisu dessert",
    newRecipes: 0,
    totalRecipes: 0,
    href: "/categories/familia-misu"
  },
  {
    name: "Freidora de Aire",
    description: "Sácale todo el partido a tu airfryer.",
    icon: <Wind className="w-6 h-6 text-primary" />,
    image: "https://placehold.co/400x300.png",
    dataAiHint: "air fryer chicken wings",
    newRecipes: 0,
    totalRecipes: 0,
    href: "/categories/freidora-de-aire"
  },
  {
    name: "Conservas",
    description: "Aprovecha los sabores de temporada.",
    icon: <CookingPot className="w-6 h-6 text-primary" />,
    image: "https://placehold.co/400x300.png",
    dataAiHint: "homemade fruit jam",
    newRecipes: 0,
    totalRecipes: 0,
    href: "/categories/conservas"
  },
  {
    name: "Pollo",
    description: "Recetas con el ingrediente estrella.",
    icon: <TraditionalIcon className="w-6 h-6 text-primary" />,
    image: "https://placehold.co/400x300.png",
    dataAiHint: "roast chicken",
    newRecipes: 1,
    totalRecipes: 1,
    href: "/categories/pollo"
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
