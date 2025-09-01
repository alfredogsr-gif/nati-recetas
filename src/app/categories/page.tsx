
'use client';

import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Coffee, Soup, Moon, Martini, Wind, Sandwich, LeafyGreen, CookingPot, Fish, Heart, CakeSlice, Beef } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { Badge } from "@/components/ui/badge";
import { ArrowRight } from 'lucide-react';
import { allRecipes } from "@/lib/recipes";
import { NatiSignature } from "@/components/nati-signature";

const getCategoryData = () => {
  const categoryMap: { [key: string]: { totalRecipes: number; image?: string; dataAiHint?: string, hasNewRecipes?: boolean } } = {};
  const usedImages = new Set<string>();

  const sevenDaysAgo = new Date();
  sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);

  allRecipes.forEach(recipe => {
    recipe.tags?.forEach(tag => {
      const normalizedTag = tag.toLowerCase().replace(/-/g, ' ');
      if (!categoryMap[normalizedTag]) {
        categoryMap[normalizedTag] = { totalRecipes: 0, hasNewRecipes: false };
      }
      categoryMap[normalizedTag].totalRecipes++;
      
      const recipeDate = new Date(recipe.publishedAt);
      if (recipeDate >= sevenDaysAgo) {
          categoryMap[normalizedTag].hasNewRecipes = true;
      }
      
      // Special case for 'la familia misu' to use a specific image
      if (normalizedTag === 'la familia misu') {
          const melomisuRecipe = allRecipes.find(r => r.id === 'melomisu');
          if (melomisuRecipe) {
            categoryMap[normalizedTag].image = melomisuRecipe.image;
            categoryMap[normalizedTag].dataAiHint = melomisuRecipe.dataAiHint;
            usedImages.add(melomisuRecipe.image);
          }
      } else if (!categoryMap[normalizedTag].image) {
        if (recipe.image && !usedImages.has(recipe.image)) {
          categoryMap[normalizedTag].image = recipe.image;
          categoryMap[normalizedTag].dataAiHint = recipe.dataAiHint || recipe.title;
          usedImages.add(recipe.image);
        } else if (recipe.image2 && !usedImages.has(recipe.image2)) {
          categoryMap[normalizedTag].image = recipe.image2;
          categoryMap[normalizedTag].dataAiHint = recipe.dataAiHint || recipe.title;
          usedImages.add(recipe.image2);
        }
      }
    });
  });

  return categoryMap;
};


const categoryList = [
  {
    name: "Desayunos",
    description: "Empieza el día con energía y sabor.",
    icon: <Coffee className="w-6 h-6 text-primary" />,
    image: "https://placehold.co/400x300.png",
    dataAiHint: "healthy breakfast bowl",
    href: "/categories/desayunos"
  },
  {
    name: "Comidas",
    description: "Platos completos para el mediodía.",
    icon: <Soup className="w-6 h-6 text-primary" />,
    image: "https://placehold.co/400x300.png",
    dataAiHint: "hearty lunch stew",
    href: "/categories/comidas"
  },
  {
    name: "Cenas",
    description: "Ideas ligeras y deliciosas para la noche.",
    icon: <Moon className="w-6 h-6 text-primary" />,
    image: "https://placehold.co/400x300.png",
    dataAiHint: "light dinner salmon",
    href: "/categories/cenas"
  },
  {
    name: "Aperitivos",
    description: "Para abrir boca y compartir con amigos.",
    icon: <Martini className="w-6 h-6 text-primary" />,
    image: "https://placehold.co/400x300.png",
    dataAiHint: "cheese board appetizer",
    href: "/categories/aperitivos"
  },
  {
    name: "Postres",
    description: "El toque dulce para un final perfecto.",
    icon: <CakeSlice className="w-6 h-6 text-primary" />,
    image: "https://i.imgur.com/sC21A6s.jpeg",
    dataAiHint: "delicious dessert cake",
    href: "/categories/postres"
  },
  {
    name: "Ensaladas",
    description: "Opciones frescas, sanas y muy originales.",
    icon: <LeafyGreen className="w-6 h-6 text-primary" />,
    image: "https://natirecetascaseras.wordpress.com/wp-content/uploads/2025/06/ensalada-cesar-con-pollo-la-reina-de-las-ensaladas-con-su-corona-de-crujientes-1.jpg",
    dataAiHint: "caesar salad",
    href: "/categories/ensaladas"
  },
  {
    name: "Carnes",
    description: "Recetas con chicha para chuparse los dedos.",
    icon: <Beef className="w-6 h-6 text-primary" />,
    image: "https://natirecetascaseras.wordpress.com/wp-content/uploads/2025/04/filete-wellington-con-masa-filo-crujiente-tapenade-y-reduccion-de-higos-by-nati-recetas-caseras-2.jpeg",
    dataAiHint: "gourmet meat dish",
    href: "/categories/carnes"
  },
  {
    name: "Pescados",
    description: "Recetas para disfrutar de los tesoros del mar.",
    icon: <Fish className="w-6 h-6 text-primary" />,
    image: "https://placehold.co/400x300.png",
    dataAiHint: "grilled fish herbs",
    href: "/categories/pescados"
  },
  {
    name: "Panes",
    description: "El placer de hornear tu propio pan en casa.",
    icon: <Sandwich className="w-6 h-6 text-primary" />,
    image: "https://placehold.co/400x300.png",
    dataAiHint: "artisanal homemade bread",
    href: "/categories/panes"
  },
  {
    name: "La familia misú",
    description: "Mis tiramisús más originales y atrevidos.",
    icon: <Heart className="w-6 h-6 text-primary" />,
    image: "https://natirecetascaseras.wordpress.com/wp-content/uploads/2025/06/tiramisu-de-melocoton-con-almibar-un-giro-refrescante-2.jpeg",
    dataAiHint: "peach tiramisu",
    href: "/categories/la-familia-misu"
  },
  {
    name: "Freidora de Aire",
    description: "Sácale todo el partido a tu airfryer.",
    icon: <Wind className="w-6 h-6 text-primary" />,
    image: "https://placehold.co/400x300.png",
    dataAiHint: "air fryer chicken wings",
    href: "/categories/freidora-de-aire"
  },
  {
    name: "Conservas",
    description: "Aprovecha los sabores de temporada.",
    icon: <CookingPot className="w-6 h-6 text-primary" />,
    image: "https://placehold.co/400x300.png",
    dataAiHint: "homemade fruit jam",
    href: "/categories/conservas"
  },
];

export default function CategoriesPage() {
  const categoryData = getCategoryData();

  const categories = categoryList.map(category => {
    const data = categoryData[category.name.toLowerCase()];
    return {
      ...category,
      totalRecipes: data?.totalRecipes || 0,
      image: data?.image || category.image,
      dataAiHint: data?.dataAiHint || category.dataAiHint,
      hasNewRecipes: data?.hasNewRecipes || false,
    };
  }).filter(category => category.totalRecipes > 0);

  return (
    <div className="animate-fade-in-up">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-foreground">Elige tu aventura culinaria</h1>
        <p className="text-xl text-muted-foreground mt-2">Aquí hay de todo, menos recetas aburridas. ¡Vamos al lío!</p>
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
                {category.hasNewRecipes && (
                    <Badge className="absolute top-3 right-3 text-sm animate-fade-in-up bg-primary shadow-lg">¡NUEVO!</Badge>
                )}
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
              <CardFooter className="p-6 pt-0">
                <Button className="w-full group-hover:bg-accent group-hover:text-accent-foreground transition-colors">
                  Ver recetas <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                </Button>
              </CardFooter>
            </Card>
          </Link>
        ))}
      </div>
      <div className="mt-16">
        <NatiSignature />
      </div>
    </div>
  );
}
