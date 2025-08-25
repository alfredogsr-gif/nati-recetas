
'use client';

import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { PartyPopper } from 'lucide-react';
import { RecipeCard } from "@/components/recipe-card";
import { allRecipes } from "@/lib/recipes";
import Link from "next/link";
import { Button } from "@/components/ui/button";

const appetizerRecipes = allRecipes.filter(recipe => 
  recipe.tags?.includes("Aperitivos") || 
  recipe.tags?.includes("Navidad") || 
  recipe.tags?.includes("Queso")
).filter((value, index, self) => self.findIndex(t => t.id === value.id) === index); // Remove duplicates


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

      {appetizerRecipes.length > 0 ? (
         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {appetizerRecipes.map((recipe) => (
                <RecipeCard key={recipe.id} recipe={recipe} />
            ))}
        </div>
      ) : (
        <Card className="w-full text-center shadow-lg rounded-2xl mt-10">
            <CardHeader>
                <CardTitle className="mt-4 text-2xl font-bold">¡Próximamente!</CardTitle>
                <CardDescription>
                    Estoy preparando una selección de aperitivos y canapés que te va a encantar. ¡Vuelve pronto!
                </CardDescription>
            </CardHeader>
            <CardContent>
                <Button asChild>
                    <Link href="/categories">Explorar otras recetas</Link>
                </Button>
            </CardContent>
        </Card>
      )}
    </div>
  );
}
