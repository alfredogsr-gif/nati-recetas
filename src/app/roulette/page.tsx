
'use client';

import { useState, useEffect } from 'react';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Dices, Loader2, Award, Gift } from "lucide-react";
import { allRecipes } from '@/lib/recipes';
import { RecipeCard } from '@/components/recipe-card';
import { EbookCard } from '@/components/ebook-card';
import type { Recipe } from '@/lib/recipes';
import type { Ebook } from '@/lib/ebooks';
import { allEbooks } from '@/lib/ebooks';
import { useToast } from '@/hooks/use-toast';
import { cn } from '@/lib/utils';

const rouletteEbookPrize = allEbooks.find(e => e.id === 'recetas-virales-tiktok');

type Prize = Recipe | Ebook;

// Ponderación: 1 e-book por cada X recetas para controlar la probabilidad
const prizePool: Prize[] = [...allRecipes];
if (rouletteEbookPrize) {
    // Añadir el ebook para que tenga una oportunidad de salir
    prizePool.push(rouletteEbookPrize);
}


const MY_EBOOKS_STORAGE_KEY = 'myEbooks';

export default function RoulettePage() {
  const [isSpinning, setIsSpinning] = useState(false);
  const [rotation, setRotation] = useState(0);
  const [selectedPrize, setSelectedPrize] = useState<Prize | null>(null);
  const { toast } = useToast();

  const handleSpin = () => {
    if (isSpinning) return;
    
    setIsSpinning(true);
    setSelectedPrize(null);

    const newRotation = rotation + 360 * 5 + Math.random() * 360; // Gira varias veces + un ángulo aleatorio
    setRotation(newRotation);

    setTimeout(() => {
      const prizeIndex = Math.floor(Math.random() * prizePool.length);
      const prize = prizePool[prizeIndex];
      
      // Aterrizaje visual (no implementado para que el resultado sea siempre aleatorio)
      // La lógica de la ruleta visual es compleja, así que mantenemos el resultado aleatorio
      // independientemente del ángulo final.
      setSelectedPrize(prize);

      if ('isStoreItem' in prize) {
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
    }, 4000); // La duración de la animación debe coincidir con la transición CSS
  };
  
  const isRecipe = (prize: Prize): prize is Recipe => {
    return 'tags' in prize;
  }
  
  const numSegments = 12; // Número de segmentos en la ruleta visual
  const segmentAngle = 360 / numSegments;
  const segmentColors = ['hsl(var(--primary))', 'hsl(var(--secondary))', 'hsl(var(--muted))'];

  return (
    <div className="animate-fade-in-up flex flex-col items-center justify-center h-full text-center p-4">
      <Card className="w-full max-w-2xl mx-auto shadow-lg rounded-2xl overflow-hidden">
        <CardHeader>
          <div className="mx-auto bg-primary/10 p-4 rounded-full w-fit mb-4">
            <Dices className="w-12 h-12 text-primary" />
          </div>
          <CardTitle className="text-3xl font-bold">La Ruleta de Nati</CardTitle>
          <CardDescription className="text-lg text-muted-foreground px-4">
            ¿No sabes qué cocinar? ¡Deja que el destino (y yo) decidamos por ti! Pulsa el botón y prepárate para una sorpresa deliciosa... ¡quizás con premio!
          </CardDescription>
        </CardHeader>
        <CardContent className="p-6 space-y-8">

          {/* Ruleta Visual */}
          <div className="relative w-64 h-64 md:w-80 md:h-80 mx-auto flex items-center justify-center">
            <div 
              className="absolute w-full h-full rounded-full transition-transform duration-[4000ms] ease-out" 
              style={{ 
                transform: `rotate(${rotation}deg)`,
                background: `conic-gradient(
                  ${Array.from({ length: numSegments }).map((_, i) => 
                    `${segmentColors[i % segmentColors.length]} ${i * segmentAngle}deg ${(i + 1) * segmentAngle}deg`
                  ).join(', ')}
                )`
              }}
            >
              {Array.from({ length: numSegments }).map((_, i) => (
                <div 
                  key={i} 
                  className="absolute w-1/2 h-1/2 origin-bottom-right flex items-center justify-center"
                  style={{
                      transform: `rotate(${i * segmentAngle + segmentAngle / 2}deg)`
                  }}
                >
                    <span className='transform -rotate-90 text-foreground text-2xl'>
                        {i % 4 === 0 ? '🎁' : '🍳'}
                    </span>
                </div>
              ))}
            </div>
            {/* Puntero de la ruleta */}
            <div className="absolute -top-2 left-1/2 -translate-x-1/2 w-0 h-0 border-l-[15px] border-l-transparent border-r-[15px] border-r-transparent border-t-[30px] border-t-foreground z-10"></div>
             <div className="absolute w-16 h-16 bg-background rounded-full border-4 border-foreground flex items-center justify-center text-primary">
                <Gift className="w-8 h-8" />
            </div>
          </div>
          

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

