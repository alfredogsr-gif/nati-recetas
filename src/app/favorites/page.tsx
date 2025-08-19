
'use client';

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Heart } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";
import { RecipeCard } from "@/components/recipe-card";
import type { Recipe } from '@/lib/recipes';

export default function FavoritesPage() {
  const [favoriteRecipes, setFavoriteRecipes] = useState<Recipe[]>([]);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const storedFavorites = localStorage.getItem('favoriteRecipes');
    if (storedFavorites) {
      setFavoriteRecipes(Object.values(JSON.parse(storedFavorites)));
    }
  }, []);

  if (!mounted) {
    // Render nothing or a loading spinner until mounted on the client
    return null;
  }
  
  if (favoriteRecipes.length === 0) {
    return (
      <div className="flex justify-center items-center h-full animate-fade-in-up">
        <Card className="w-full max-w-md text-center shadow-lg rounded-2xl">
          <CardHeader>
            <div className="mx-auto bg-primary/10 p-4 rounded-full w-fit">
              <Heart className="w-12 h-12 text-primary" />
            </div>
            <CardTitle className="mt-4 text-2xl font-bold">❤️ Tus Recetas Favoritas</CardTitle>
            <CardDescription>
              Guarda tus recetas preferidas para tenerlas siempre a mano. ¡Tu selección personal siempre lista!
            </CardDescription>
          </CardHeader>
          <CardContent>
            <p className="mb-6 text-muted-foreground">
              Aún no has guardado ninguna receta. ¡Explora y encuentra tus próximas comidas favoritas!
            </p>
            <Button asChild>
              <Link href="/">Explorar recetas</Link>
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="animate-fade-in-up">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-foreground">Tus Recetas Favoritas</h1>
        <p className="text-xl text-muted-foreground mt-2">Tu colección personal de joyas culinarias.</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {favoriteRecipes.map((recipe) => (
          <RecipeCard key={recipe.id} recipe={recipe} />
        ))}
      </div>
    </div>
  );
}
