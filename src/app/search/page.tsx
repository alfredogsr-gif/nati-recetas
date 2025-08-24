
'use client';

import { Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { useEffect, useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Loader2, Search, Soup } from 'lucide-react';
import { RecipeCard } from '@/components/recipe-card';
import type { Recipe } from '@/lib/recipes';
import { allRecipes } from '@/lib/recipes';
import { searchRecipes } from '@/ai/flows/recipe-search-flow';
import Link from 'next/link';

function SearchResults() {
  const searchParams = useSearchParams();
  const query = searchParams.get('q') || '';
  
  const [loading, setLoading] = useState(true);
  const [results, setResults] = useState<Recipe[]>([]);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (query) {
      setLoading(true);
      setError(null);
      setResults([]);

      searchRecipes({ query })
        .then(response => {
          const recipeIds = response.results.map(r => r.id);
          const foundRecipes = allRecipes.filter(recipe => recipeIds.includes(recipe.id));
          // Sort foundRecipes based on the order from AI results
          foundRecipes.sort((a, b) => {
            const indexA = response.results.findIndex(r => r.id === a.id);
            const indexB = response.results.findIndex(r => r.id === b.id);
            return indexA - indexB;
          });
          setResults(foundRecipes);
        })
        .catch(err => {
          console.error("Error during recipe search:", err);
          setError("¡Uy! Algo ha fallado al buscar. Inténtalo de nuevo.");
        })
        .finally(() => {
          setLoading(false);
        });
    } else {
        setLoading(false);
    }
  }, [query]);

  return (
    <div className="animate-fade-in-up">
      <div className="flex items-center gap-3 mb-8">
        <Search className="w-8 h-8 text-primary" />
        <h1 className="text-3xl md:text-4xl font-bold">
          Buscando: <span className="text-primary">&quot;{query}&quot;</span>
        </h1>
      </div>

      {loading && (
        <div className="flex flex-col items-center justify-center text-center gap-4 py-16">
          <Loader2 className="w-12 h-12 text-primary animate-spin" />
          <p className="text-lg text-muted-foreground">Buscando las mejores recetas para ti...</p>
        </div>
      )}

      {error && (
        <Card className="w-full text-center shadow-lg rounded-2xl mt-10">
            <CardHeader>
                <CardTitle className="mt-4 text-2xl font-bold">¡Vaya, qué fallo!</CardTitle>
                <CardDescription>{error}</CardDescription>
            </CardHeader>
            <CardContent>
                <Button asChild>
                    <Link href="/">Volver al inicio</Link>
                </Button>
            </CardContent>
        </Card>
      )}

      {!loading && !error && results.length > 0 && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {results.map((recipe) => (
            <RecipeCard key={recipe.id} recipe={recipe} />
          ))}
        </div>
      )}

      {!loading && !error && results.length === 0 && (
        <Card className="w-full text-center shadow-lg rounded-2xl mt-10">
          <CardHeader>
            <div className="mx-auto bg-primary/10 p-4 rounded-full w-fit">
              <Soup className="w-12 h-12 text-primary" />
            </div>
            <CardTitle className="mt-4 text-2xl font-bold">¡Vaya, qué hambre!</CardTitle>
            <CardDescription>
              No he encontrado ninguna receta que coincida con &quot;{query}&quot;.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <p className="mb-6 text-muted-foreground">
              A lo mejor si pruebas con otros ingredientes... ¡Seguro que encontramos algo!
            </p>
            <Button asChild>
              <Link href="/">Volver a buscar</Link>
            </Button>
          </CardContent>
        </Card>
      )}
    </div>
  );
}

export default function SearchPage() {
    return (
        <Suspense fallback={<div>Cargando...</div>}>
            <SearchResults />
        </Suspense>
    )
}
