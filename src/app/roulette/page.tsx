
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
import Image from 'next/image';

const rouletteEbookPrize = allEbooks.find(e => e.id === 'recetas-virales-tiktok');

type Prize = (Recipe | Ebook) & { name: string };

const prizePool: Prize[] = [
    ...(allRecipes.map(r => ({...r, name: r.title}))),
    ...(rouletteEbookPrize ? [{...rouletteEbookPrize, name: rouletteEbookPrize.title}] : [])
];

const displayedPrizes: Prize[] = [
    allRecipes.find(r => r.id === 'tarta-de-queso-la-vina')!,
    allRecipes.find(r => r.id === 'tacos-de-carnitas')!,
    rouletteEbookPrize!,
    allRecipes.find(r => r.id === 'pechugas-de-pollo-jugosas-al-horno')!,
    allRecipes.find(r => r.id === 'ensalada-cesar-con-pollo-crujiente')!,
    allRecipes.find(r => r.id === 'pollo-caprese-de-supermercado')!,
    allRecipes.find(r => r.id === 'cafe-dalgona')!,
    allRecipes.find(r => r.id === 'tosta-de-pollo-a-limon')!,
].map(p => ({ ...p, name: p.title }));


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

    const prizeIndex = Math.floor(Math.random() * prizePool.length);
    const prize = prizePool[prizeIndex];

    const fullRotations = Math.floor(Math.random() * 3) + 5; 
    const prizeAngle = 360 / displayedPrizes.length * prizeIndex;
    const randomOffsetInSegment = Math.random() * (360 / displayedPrizes.length - 20) + 10;
    
    const newRotation = (360 * fullRotations) + prizeAngle + randomOffsetInSegment;
    
    setRotation(prevRotation => prevRotation + newRotation);

    setTimeout(() => {
      setSelectedPrize(prize);

      if ('isStoreItem' in prize) {
        const myEbookIds: string[] = JSON.parse(localStorage.getItem('myEbooks') || '[]');
        if (!myEbookIds.includes(prize.id)) {
            myEbookIds.push(prize.id);
            localStorage.setItem('myEbooks', JSON.stringify(myEbookIds));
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
    }, 8000); 
  };
  
  const isRecipe = (prize: Prize): prize is Recipe => {
    return 'tags' in prize;
  }
  
  const numSegments = displayedPrizes.length;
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
              className="absolute w-full h-full rounded-full transition-transform" 
              style={{ 
                transform: `rotate(${rotation}deg)`,
                transitionDuration: isSpinning ? '8s' : '0s',
                transitionTimingFunction: 'cubic-bezier(0.1, 0.5, 0.2, 1)',
                background: `conic-gradient(
                  from -${segmentAngle / 2}deg,
                  ${Array.from({ length: numSegments }).map((_, i) => 
                    `${segmentColors[i % segmentColors.length]} ${i * segmentAngle}deg ${(i + 1) * segmentAngle}deg`
                  ).join(', ')}
                )`,
                boxShadow: '0 10px 25px rgba(0,0,0,0.1), inset 0 0 20px rgba(0,0,0,0.25)'
              }}
            >
              {displayedPrizes.map((prize, i) => {
                const angle = i * segmentAngle;
                const textRadius = 110; // Adjust this value if the size of the roulette changes
                return (
                    <div
                        key={i}
                        className="absolute top-0 left-0 w-full h-full"
                        style={{ transform: `rotate(${angle}deg)`}}
                    >
                        <div 
                           className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[160px] text-center text-white font-bold text-xs uppercase"
                           style={{ 
                             transform: `translateY(-${textRadius}px) rotate(${segmentAngle / 2}deg)`,
                             filter: 'drop-shadow(0 1px 2px rgba(0,0,0,0.5))'
                            }}
                        >
                            {prize.name.split(' ').slice(0, 3).join(' ')}
                        </div>
                    </div>
                )
              })}
            </div>
            
             <button onClick={handleSpin} disabled={isSpinning} className="absolute w-28 h-28 md:w-36 md:h-36 bg-background rounded-full border-8 border-foreground/30 shadow-inner flex items-center justify-center text-primary z-10 overflow-hidden cursor-pointer hover:scale-105 active:scale-95 transition-transform">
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

