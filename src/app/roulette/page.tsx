
'use client';

import { useState, useEffect } from 'react';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Dices, Loader2 } from "lucide-react";
import { allRecipes } from '@/lib/recipes';
import { RecipeCard } from '@/components/recipe-card';
import type { Recipe } from '@/lib/recipes';

export default function RoulettePage() {
  const [isSpinning, setIsSpinning] = useState(false);
  const [selectedRecipe, setSelectedRecipe] = useState<Recipe | null>(null);

  const handleSpin = () => {
    setIsSpinning(true);
    setSelectedRecipe(null);

    setTimeout(() => {
      const randomIndex = Math.floor(Math.random() * allRecipes.length);
      setSelectedRecipe(allRecipes[randomIndex]);
      setIsSpinning(false);
    }, 2000); // Simulate spinning for 2 seconds
  };

  return (
    <div className="animate-fade-in-up flex flex-col items-center justify-center h-full text-center">
      <Card className="w-full max-w-2xl mx-auto shadow-lg rounded-2xl">
        <CardHeader>
          <div className="mx-auto bg-primary/10 p-4 rounded-full w-fit mb-4">
            <Dices className="w-12 h-12 text-primary" />
          </div>
          <CardTitle className="text-3xl font-bold">La Ruleta de Nati</CardTitle>
          <CardDescription className="text-lg text-muted-foreground px-4">
            ¿No sabes qué cocinar? ¡Deja que el destino (y yo) decidamos por ti! Pulsa el botón y prepárate para una sorpresa deliciosa.
          </CardDescription>
        </CardHeader>
        <CardContent className="p-6 space-y-6">
          <div className="flex justify-center">
            <Button onClick={handleSpin} disabled={isSpinning} size="lg" className="text-lg font-bold min-w-[200px]">
              {isSpinning ? (
                <>
                  <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                  Girando...
                </>
              ) : (
                '¡Girar la ruleta!'
              )}
            </Button>
          </div>
        </CardContent>
      </Card>
      
      {selectedRecipe && (
         <div className="mt-12 w-full max-w-md animate-fade-in-up">
            <h2 className="text-2xl font-bold mb-4">¡La receta elegida es...!</h2>
            <RecipeCard recipe={selectedRecipe} />
        </div>
      )}
    </div>
  );
}

