
'use client';

import { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Dices, Loader2 } from "lucide-react";
import { allRecipes } from '@/lib/recipes';
import { RecipeCard } from '@/components/recipe-card';
import type { Recipe } from '@/lib/recipes';
import Image from 'next/image';

const prizePool: Recipe[] = [...allRecipes].slice(0, 8); // Limit to 8 for visual clarity

const rouletteColors = [
    '#fde047', // yellow-300
    '#f9a8d4', // pink-300
    '#93c5fd', // blue-300
    '#a7f3d0', // green-200
    '#fca5a5', // red-300
    '#c4b5fd', // violet-300
    '#fdba74', // orange-300
    '#d9f99d', // lime-200
];

const segmentAngle = 360 / prizePool.length;

export default function RoulettePage() {
  const [isSpinning, setIsSpinning] = useState(false);
  const [rotation, setRotation] = useState(0);
  const [selectedPrize, setSelectedPrize] = useState<Recipe | null>(null);

  const handleSpin = () => {
    if (isSpinning) return;
    
    setIsSpinning(true);
    setSelectedPrize(null);

    const prizeIndex = Math.floor(Math.random() * prizePool.length);
    const prize = prizePool[prizeIndex];

    const fullRotations = Math.floor(Math.random() * 3) + 4; // Entre 4 y 6 vueltas
    const prizeAngle = 360 - (segmentAngle * prizeIndex);
    const randomOffsetInSegment = Math.random() * (segmentAngle - 10) + 5;
    
    const newRotation = (360 * fullRotations) + prizeAngle - (segmentAngle/2) - randomOffsetInSegment;
    
    setRotation(prevRotation => prevRotation + newRotation);

    setTimeout(() => {
      setSelectedPrize(prize);
      setIsSpinning(false);
    }, 8000); 
  };
  
  return (
    <div className="animate-fade-in-up flex flex-col items-center justify-center h-full text-center p-4">
      <Card className="w-full max-w-2xl mx-auto shadow-2xl rounded-3xl overflow-hidden">
        <CardHeader>
          <div className="mx-auto bg-primary/10 p-4 rounded-full w-fit mb-4">
            <Dices className="w-12 h-12 text-primary" />
          </div>
          <CardTitle className="text-3xl font-bold">La Ruleta de Nati</CardTitle>
          <CardDescription className="text-lg text-muted-foreground px-4">
            ¿No sabes qué cocinar? ¡Deja que el destino (y yo) decidamos por ti! Pulsa el botón y prepárate para una sorpresa deliciosa.
          </CardDescription>
        </CardHeader>
        <CardContent className="p-6 space-y-8 flex flex-col items-center">

          <div className="relative w-80 h-80 md:w-96 md:h-96 mx-auto flex items-center justify-center">
            <div className="absolute -top-4 left-1/2 -translate-x-1/2 z-20" style={{ filter: 'drop-shadow(0 4px 3px rgba(0,0,0,0.2))' }}>
              <div className="w-0 h-0 border-l-[18px] border-l-transparent border-r-[18px] border-r-transparent border-t-[30px] border-t-foreground"></div>
            </div>

            <div 
              className="absolute w-full h-full rounded-full border-8 border-foreground/30 shadow-inner overflow-hidden" 
              style={{ 
                transform: `rotate(${rotation}deg)`,
                transition: 'transform 8s cubic-bezier(0.25, 1, 0.5, 1)',
              }}
            >
              {prizePool.map((prize, index) => (
                <div
                  key={prize.id}
                  className="absolute w-full h-full"
                  style={{
                    transform: `rotate(${segmentAngle * index}deg)`,
                    clipPath: `polygon(50% 50%, 100% 0, 100% 100%)`,
                  }}
                >
                  <div
                    className="absolute w-full h-full flex items-center justify-center"
                    style={{
                      transformOrigin: '0 0',
                      transform: `rotate(${segmentAngle}deg) skewY(-${90 - segmentAngle}deg)`,
                      background: rouletteColors[index % rouletteColors.length],
                    }}
                  />
                   <div 
                     className="absolute top-0 left-1/2 w-1/2 h-1/2 flex items-center justify-center"
                     style={{
                        transformOrigin: '0% 100%',
                        transform: `rotate(${segmentAngle/2}deg) translateY(-25%)`
                     }}
                    >
                     <Image
                        src={prize.image}
                        alt={prize.title}
                        width={60}
                        height={60}
                        className="object-cover rounded-full shadow-lg"
                        style={{
                            transform: `rotate(${-90 - segmentAngle/2}deg)`
                        }}
                     />
                   </div>
                </div>
              ))}
            </div>
            
            <button onClick={handleSpin} disabled={isSpinning} className="absolute w-28 h-28 md:w-36 md:h-36 bg-background rounded-full border-8 border-foreground/30 shadow-inner flex items-center justify-center text-primary z-10 overflow-hidden cursor-pointer hover:scale-105 active:scale-95 transition-transform">
                <img
                    src="https://natirecetascaseras.wordpress.com/wp-content/uploads/2025/07/logo-estudio-de-diseno-circular-femenino-rosa-y-negro-2.png"
                    alt="Nati Recetas Logo"
                    className="object-cover w-full h-full scale-105"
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
                ¡La receta elegida es...!
            </h2>
            <RecipeCard recipe={selectedPrize} />
        </div>
      )}
    </div>
  );
}
