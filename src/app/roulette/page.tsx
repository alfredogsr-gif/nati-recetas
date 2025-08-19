
'use client';

import { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Dices, Loader2, Award } from "lucide-react";
import { allRecipes } from '@/lib/recipes';
import { RecipeCard } from '@/components/recipe-card';
import { EbookCard } from '@/components/ebook-card';
import type { Recipe } from '@/lib/recipes';
import type { Ebook } from '@/lib/ebooks';
import { allEbooks } from '@/lib/ebooks';
import { useToast } from '@/hooks/use-toast';

const rouletteEbookPrize = allEbooks.find(e => e.id === 'recetas-virales-tiktok');

type Prize = Recipe | Ebook;

// Ponderación: 1 e-book por cada X recetas para controlar la probabilidad
const prizePool: Prize[] = [...allRecipes];
if (rouletteEbookPrize) {
    // Añadir el ebook varias veces para aumentar su probabilidad si se quiere
    prizePool.push(rouletteEbookPrize);
}


const MY_EBOOKS_STORAGE_KEY = 'myEbooks';

export default function RoulettePage() {
  const [isSpinning, setIsSpinning] = useState(false);
  const [selectedPrize, setSelectedPrize] = useState<Prize | null>(null);
  const { toast } = useToast();

  const handleSpin = () => {
    setIsSpinning(true);
    setSelectedPrize(null);

    setTimeout(() => {
      const randomIndex = Math.floor(Math.random() * prizePool.length);
      const prize = prizePool[randomIndex];
      setSelectedPrize(prize);

      // Si el premio es un Ebook, añadirlo a la biblioteca
      if ('price' in prize || 'isStoreItem' in prize) { // Type guard to check if it's an Ebook
        const myEbookIds: string[] = JSON.parse(localStorage.getItem(MY_EBOOKS_STORAGE_KEY) || '[]');
        if (!myEbookIds.includes(prize.id)) {
            myEbookIds.push(prize.id);
            localStorage.setItem(MY_EBOOKS_STORAGE_KEY, JSON.stringify(myEbookIds));
            toast({
                title: "¡Premio conseguido!",
                description: `El e-book "${prize.title}" se ha añadido a "Mis Libros".`,
            });
        }
      }

      setIsSpinning(false);
    }, 2000); // Simulate spinning for 2 seconds
  };
  
  const isRecipe = (prize: Prize): prize is Recipe => {
    return 'tags' in prize;
  }

  return (
    <div className="animate-fade-in-up flex flex-col items-center justify-center h-full text-center">
      <Card className="w-full max-w-2xl mx-auto shadow-lg rounded-2xl">
        <CardHeader>
          <div className="mx-auto bg-primary/10 p-4 rounded-full w-fit mb-4">
            <Dices className="w-12 h-12 text-primary" />
          </div>
          <CardTitle className="text-3xl font-bold">La Ruleta de Nati</CardTitle>
          <CardDescription className="text-lg text-muted-foreground px-4">
            ¿No sabes qué cocinar? ¡Deja que el destino (y yo) decidamos por ti! Pulsa el botón y prepárate para una sorpresa deliciosa... ¡quizás con premio!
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
      
      {selectedPrize && (
         <div className="mt-12 w-full max-w-md animate-fade-in-up">
            <h2 className="text-2xl font-bold mb-4 flex items-center justify-center gap-2">
                {isRecipe(selectedPrize) ? "¡La receta elegida es...!" : <><Award className="text-primary w-6 h-6"/> ¡Has ganado un premio!</>}
            </h2>
            {isRecipe(selectedPrize) ? (
                <RecipeCard recipe={selectedPrize} />
            ) : (
                <EbookCard ebook={selectedPrize} />
            )}
        </div>
      )}
    </div>
  );
}
