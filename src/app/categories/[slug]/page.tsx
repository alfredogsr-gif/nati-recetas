
'use client';

import { Input } from "@/components/ui/input";
import { Search, Soup } from "lucide-react";
import { allRecipes } from "@/lib/recipes";
import { RecipeCard } from "@/components/recipe-card";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { useMemo, useState, use } from "react";
import { notFound } from 'next/navigation';

// Helper function to normalize strings (remove accents, to lower case)
const normalizeString = (str: string) => {
  if (!str) return '';
  return str
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
};

export default function CategoryPage({ params: paramsPromise }: { params: Promise<{ slug: string }> }) {
  const params = use(paramsPromise);
  const [searchQuery, setSearchQuery] = useState('');
  const categorySlug = decodeURIComponent(params.slug).replace(/-/g, ' ');

  const recipes = useMemo(() => {
    const normalizedCategorySlug = normalizeString(categorySlug);
    if (!normalizedCategorySlug) return [];
    
    const categoryRecipes = allRecipes.filter(recipe => 
      recipe.tags?.some(tag => normalizeString(tag) === normalizedCategorySlug)
    );

    if (!searchQuery) {
        return categoryRecipes;
    }

    const normalizedSearchQuery = normalizeString(searchQuery);
    return categoryRecipes.filter(recipe => {
        const titleMatch = normalizeString(recipe.title).includes(normalizedSearchQuery);
        const ingredientMatch = recipe.ingredients.some(ingredient => normalizeString(ingredient).includes(normalizedSearchQuery));
        return titleMatch || ingredientMatch;
    });

  }, [categorySlug, searchQuery]);
  
  const categoryName = useMemo(() => {
    const normalizedSlug = normalizeString(categorySlug);
    // Find a recipe to get the original tag name with accents
    const recipeWithTag = allRecipes.find(r => r.tags?.some(tag => normalizeString(tag) === normalizedSlug));
    if (recipeWithTag) {
      const matchingTag = recipeWithTag.tags?.find(tag => normalizeString(tag) === normalizedSlug);
      if (matchingTag) return matchingTag;
    }
    // Fallback to the slug if no recipes are found or tag doesn't match
    return categorySlug.charAt(0).toUpperCase() + categorySlug.slice(1);
  }, [categorySlug]);

  return (
    <div className="animate-fade-in-up">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-8 gap-4">
        <h1 className="text-3xl md:text-4xl font-bold capitalize">
          {categoryName}
        </h1>
        <div className="relative w-full md:w-72">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
          <Input 
            placeholder="Buscar en esta categoría..." 
            className="pl-10 rounded-full"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
      </div>
      
      {recipes.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {recipes.map((recipe) => (
            <RecipeCard key={recipe.id} recipe={recipe} />
          ))}
        </div>
      ) : (
        <Card className="w-full text-center shadow-lg rounded-2xl mt-10">
          <CardHeader>
            <div className="mx-auto bg-primary/10 p-4 rounded-full w-fit">
              <Soup className="w-12 h-12 text-primary" />
            </div>
            <CardTitle className="mt-4 text-2xl font-bold">¡Vaya, qué hambre!</CardTitle>
            <CardDescription>
              {searchQuery ? 
                `No he encontrado ninguna receta con "${searchQuery}" en la categoría de "${categoryName}".` :
                `Parece que todavía no he añadido ninguna receta a la categoría de "${categoryName}".`
              }
            </CardDescription>
          </CardHeader>
          <CardContent>
            <p className="mb-6 text-muted-foreground">
              ¡Pero no te preocupes! Estoy en la cocina preparando cosas nuevas. Mientras tanto, puedes explorar otras categorías.
            </p>
            <Button asChild>
              <Link href="/categories">Ver otras categorías</Link>
            </Button>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
