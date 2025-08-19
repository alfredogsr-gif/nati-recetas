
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
import Image from 'next/image';

const rouletteEbookPrize = allEbooks.find(e => e.id === 'recetas-virales-tiktok');

type Prize = (Recipe | Ebook) & { name: string };

const prizePool: Prize[] = [
    ...(allRecipes.map(r => ({...r, name: r.title}))),
    ...(rouletteEbookPrize ? [{...rouletteEbookPrize, name: rouletteEbookPrize.title}] : [])
];

// We'll select 8 prizes to display on the wheel for visual consistency
const displayPrizes: Prize[] = [
    allRecipes[0],
    allRecipes[1],
    allRecipes[2],
    allRecipes[3],
    allRecipes[4],
    allRecipes[5],
    allRecipes[6],
    rouletteEbookPrize!,
].map(p => ({ ...p, name: p.title }));


const MY_EBOOKS_STORAGE_KEY = 'myEbooks';

const segmentColors = [
  '#D92B2B', // Rojo
  '#F2994A', // Naranja
  '#9B59B6', // Morado
  '#F1C40F', // Amarillo
  '#2ECC71', // Verde
  '#3498DB', // Azul
  '#E91E63', // Rosa
  '#f8b400'  // Dorado para el premio
];


export default function RoulettePage() {
  const [isSpinning, setIsSpinning] = useState(false);
  const [rotation, setRotation] = useState(0);
  const [selectedPrize, setSelectedPrize] = useState<Prize | null>(null);
  const { toast } = useToast();

  const handleSpin = () => {
    if (isSpinning) return;
    
    setIsSpinning(true);
    setSelectedPrize(null);

    const fullRotations = 10;
    const extraRotation = Math.floor(Math.random() * 360);
    const newRotation = rotation + 360 * fullRotations + extraRotation; 
    setRotation(newRotation);

    setTimeout(() => {
      const prizeIndex = Math.floor(Math.random() * prizePool.length);
      const prize = prizePool[prizeIndex];
      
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
        } else {
             toast({
                title: "¡Qué suerte!",
                description: `Ya tenías el e-book "${prize.title}", ¡así que has ganado una tirada extra!`,
            });
        }
      }

      setIsSpinning(false);
    }, 8000); // Duración de la animación
  };
  
  const isRecipe = (prize: Prize): prize is Recipe => {
    return 'tags' in prize;
  }
  
  const numSegments = 8;
  const segmentAngle = 360 / numSegments;

  return (
    <div className="animate-fade-in-up flex flex-col items-center justify-center h-full text-center p-4">
      <Card className="w-full max-w-2xl mx-auto shadow-2xl rounded-3xl overflow-hidden">
        <CardHeader>
          <div className="mx-auto bg-primary/10 p-4 rounded-full w-fit mb-4">
            <Dices className="w-12 h-12 text-primary" />
          </div>
          <CardTitle className="text-3xl font-bold">La Ruleta de Nati</CardTitle>
          <CardDescription className="text-lg text-muted-foreground px-4">
            ¿No sabes qué cocinar? ¡Deja que el destino (y yo) decidamos por ti! Pulsa el botón y prepárate para una sorpresa deliciosa... ¡quizás con premio!
          </CardDescription>
        </CardHeader>
        <CardContent className="p-6 space-y-8 flex flex-col items-center">

          <div className="relative w-80 h-80 md:w-96 md:h-96 mx-auto flex items-center justify-center">
            <div className="absolute -top-4 left-1/2 -translate-x-1/2 z-20" style={{ filter: 'drop-shadow(0 4px 3px rgba(0,0,0,0.2))' }}>
              <div className="w-0 h-0 border-l-[18px] border-l-transparent border-r-[18px] border-r-transparent border-t-[30px] border-t-foreground"></div>
            </div>

            <div 
              className="absolute w-full h-full rounded-full transition-transform duration-[8000ms]" 
              style={{ 
                transform: `rotate(${rotation}deg)`,
                transitionTimingFunction: 'cubic-bezier(0.1, 0.7, 0.3, 1)',
                background: `conic-gradient(
                  from -${segmentAngle / 2}deg,
                  ${Array.from({ length: numSegments }).map((_, i) => 
                    `${segmentColors[i % segmentColors.length]} ${i * segmentAngle}deg ${(i + 1) * segmentAngle}deg`
                  ).join(', ')}
                )`,
                boxShadow: '0 10px 25px rgba(0,0,0,0.1), inset 0 0 20px rgba(0,0,0,0.25)'
              }}
            >
                 {displayPrizes.map((prize, i) => {
                    const angle = i * segmentAngle + segmentAngle / 2;
                    const textRadius = '65%';
                    return (
                       <div
                        key={i}
                        className="absolute w-full h-full"
                        style={{ transform: `rotate(${angle}deg)` }}
                       >
                           <p 
                            className="absolute text-white/90 font-bold text-xs w-1/2 text-center" 
                            style={{ 
                                left: `50%`,
                                top: `calc(${textRadius} - 50%)`,
                                transform: 'translate(-50%, -50%) rotate(180deg)',
                                filter: 'drop-shadow(0 2px 2px rgba(0,0,0,0.4))'
                            }}
                           >
                            {prize.name.substring(0, 20)}{prize.name.length > 20 ? '...' : ''}
                           </p>
                       </div>
                    )
                 })}
            </div>
            
             <button onClick={handleSpin} disabled={isSpinning} className="absolute w-28 h-28 md:w-36 md:h-36 bg-background rounded-full border-8 border-foreground/30 shadow-inner flex items-center justify-center text-primary z-10 overflow-hidden cursor-pointer hover:scale-105 transition-transform">
                <Image
                    src="https://natirecetascaseras.wordpress.com/wp-content/uploads/2025/07/logo-estudio-de-diseno-circular-femenino-rosa-y-negro-2.png"
                    alt="Nati Recetas Logo"
                    width={180}
                    height={180}
                    className="object-cover scale-105"
                />
            </button>
          </div>
          
          <div className="flex justify-center mt-8">
            <Button onClick={handleSpin} disabled={isSpinning} size="lg" className="text-lg font-bold min-w-[200px] rounded-full shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all duration-150">
              {isSpinning ? (
                <>
                  <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                  Girando...
                </>
              ) : (
                '¡A girar!'
              )}
            </Button>
          </div>
        </CardContent>
      </Card>
      
      {selectedPrize && !isSpinning && (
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
