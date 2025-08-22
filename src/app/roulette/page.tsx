
'use client';

import { useState, useEffect, useRef } from 'react';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Loader2, Gift, Users, Eye, Sparkles } from "lucide-react";
import { allRecipes } from '@/lib/recipes';
import { RecipeCard } from '@/components/recipe-card';
import type { Recipe } from '@/lib/recipes';
import { EbookCard } from '@/components/ebook-card';
import { prizeEbooks } from '@/lib/ebooks';
import type { Ebook } from '@/lib/ebooks';
import Image from 'next/image';
import { RouletteIcon } from '@/components/roulette-icon';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';

type Prize = (Recipe & { type: 'recipe' }) | (Ebook & { type: 'ebook' });

const rouletteColors = [
    '#ffadad', '#ffd6a5', '#fdffb6', '#caffbf',
    '#9bf6ff', '#a0c4ff', '#bdb2ff', '#ffc6ff',
];

const StatCard = ({ icon, value, label }: { icon: React.ReactNode, value: string, label: string }) => (
    <div className="flex items-center gap-3">
        <div className="bg-primary/10 p-2 rounded-lg">
            {icon}
        </div>
        <div>
            <p className="font-bold text-lg text-foreground">{value}</p>
            <p className="text-xs text-muted-foreground">{label}</p>
        </div>
    </div>
);

const rouletteTitles = [
    "La Ruleta de Nati",
    "¿Qué cocino hoy?",
    "¡Gira y a cocinar!",
    "La Rueda de la Fortuna... y del Hambre",
    "El Oráculo de las Recetas"
];

const rouletteDescriptions = [
    "¿No sabes qué cocinar? ¡Deja que el destino (y yo) decidamos por ti! Pulsa el botón y prepárate para una sorpresa deliciosa.",
    "Si tu nevera es un misterio y tu inspiración está de vacaciones, estás en el lugar correcto. ¡Gira la ruleta y que la suerte te acompañe!",
    "Advertencia: esta ruleta puede causar antojos repentinos y ganas de liarla en la cocina. ¡Gira bajo tu propia responsabilidad!",
    "Dale un giro a tu menú diario. Literalmente. Pulsa el botón y descubre tu próxima receta estrella.",
    "El azar nunca fue tan sabroso. Confía en la ruleta, que de recetas sé un rato. ¡Vamos a ver qué te toca hoy!"
];

const getFixedPrizes = (): Prize[] => {
    const recipePrize = allRecipes.find(r => r.id === 'pollo-caprese-de-supermercado');
    const ebookPrize = prizeEbooks.length > 0 ? { ...prizeEbooks[0], type: 'ebook' as const } : undefined;

    if (!recipePrize || !ebookPrize) {
        // Handle case where prizes can't be found, though it's unlikely with fixed data
        return [];
    }
    
    // Return a fixed, ordered array for reliability
    return [
        { ...recipePrize, type: 'recipe' as const },
        ebookPrize
    ];
}


export default function RoulettePage() {
  const [isSpinning, setIsSpinning] = useState(false);
  const [isPrizeModalOpen, setIsPrizeModalOpen] = useState(false);
  const [selectedPrize, setSelectedPrize] = useState<Prize | null>(null);
  const [stats, setStats] = useState({ spins: 0, prizes: 0, visits: 0 });
  const [randomTitle, setRandomTitle] = useState('');
  const [randomDescription, setRandomDescription] = useState('');
  
  const [prizePool] = useState<Prize[]>(getFixedPrizes());
  
  const rouletteRef = useRef<HTMLDivElement>(null);
  
  // This state will keep track of the current rotation angle for CSS purposes.
  const currentRotation = useRef(0);

  useEffect(() => {
    let storedStats;
    try {
      storedStats = JSON.parse(localStorage.getItem('rouletteStats_v1') || '{}');
    } catch (e) {
      storedStats = {};
    }

    const now = Date.now();
    
    let currentSpins = storedStats.spins || 1400 + Math.floor(Math.random() * 200);
    let currentPrizes = storedStats.prizes || 150 + Math.floor(Math.random() * 50);
    let currentVisits = storedStats.visits || 8000 + Math.floor(Math.random() * 1000);

    if (storedStats.timestamp) {
        const hoursPassed = Math.max(1, (now - storedStats.timestamp) / (1000 * 60 * 60));
        currentSpins += Math.floor(Math.random() * 5 * hoursPassed);
        currentPrizes += Math.floor(Math.random() * 1 * hoursPassed);
        currentVisits += Math.floor(Math.random() * 10 * hoursPassed);
    }

    const newStats = {
        spins: currentSpins,
        prizes: currentPrizes,
        visits: currentVisits,
        timestamp: now,
    };

    setStats(newStats);
    try {
        localStorage.setItem('rouletteStats_v1', JSON.stringify(newStats));
    } catch (error) {
        console.error("Failed to save initial stats to localStorage", error);
    }
    
    setRandomTitle(rouletteTitles[Math.floor(Math.random() * rouletteTitles.length)]);
    setRandomDescription(rouletteDescriptions[Math.floor(Math.random() * rouletteDescriptions.length)]);
  }, []);

  if (prizePool.length === 0) {
    return null; // or a loading skeleton
  }

  const segmentAngle = 360 / prizePool.length;

  const gradientParts = prizePool.map((_, index) => {
    const color = rouletteColors[index % rouletteColors.length];
    const startAngle = index * segmentAngle;
    const endAngle = (index + 1) * segmentAngle;
    return `${color} ${startAngle}deg ${endAngle}deg`;
  }).join(', ');

  const conicGradient = `conic-gradient(from ${-segmentAngle / 2}deg, ${gradientParts})`;

  const updateAndSaveStats = (newSpins: number, newPrizes: number, newVisits: number) => {
    const newStats = { spins: newSpins, prizes: newPrizes, visits: newVisits, timestamp: Date.now() };
    setStats(newStats);
    try {
      localStorage.setItem('rouletteStats_v1', JSON.stringify(newStats));
    } catch (error) {
      console.error("Failed to save stats to localStorage", error);
    }
  };


  const handleSpin = () => {
    if (isSpinning || prizePool.length === 0) return;
    
    setIsSpinning(true);
    setSelectedPrize(null);
    
    // 1. Determine the winning prize FIRST
    const winningPrizeIndex = Math.floor(Math.random() * prizePool.length);
    const winningPrize = prizePool[winningPrizeIndex];
    
    // 2. Calculate the exact angle to stop at for that prize
    const baseAngle = winningPrizeIndex * segmentAngle;
    // Add a random offset so it doesn't stop exactly in the middle every time
    const offsetInSegment = (Math.random() * 0.8 + 0.1) * segmentAngle; 
    const targetAngle = baseAngle + offsetInSegment;
    
    // 3. Calculate how many full rotations to add for visual effect.
    // The previous rotation angle is added to make the spin look continuous.
    const fullRotations = (Math.floor(Math.random() * 3) + 5) * 360;
    
    // The final rotation is the sum of full spins plus the angle to the target.
    // We use modulo 360 on the current rotation to avoid excessively large numbers.
    const finalRotation = (currentRotation.current % 360) + fullRotations + (360 - targetAngle);

    // Apply the rotation via CSS transition
    if(rouletteRef.current) {
        rouletteRef.current.style.transition = `transform 8s cubic-bezier(0.25, 1, 0.5, 1)`;
        rouletteRef.current.style.transform = `rotate(${finalRotation}deg)`;
    }
    
    // Save the final angle for the next spin
    currentRotation.current = finalRotation;
    
    // 5. After the animation, show the prize
    setTimeout(() => {
      setSelectedPrize(winningPrize);
      setIsPrizeModalOpen(true);
      setIsSpinning(false);
      updateAndSaveStats(stats.spins + 1, stats.prizes + 1, stats.visits + 1);
    }, 8050); // This duration must match the CSS transition duration
  };

  return (
    <div className="animate-fade-in-up flex flex-col items-center justify-center h-full text-center p-4">
      <Card className="w-full max-w-2xl mx-auto shadow-2xl rounded-3xl overflow-hidden">
        <CardHeader>
          <div className="mx-auto w-fit mb-4">
            <RouletteIcon size="lg" />
          </div>
          <CardTitle className="text-3xl font-bold">{randomTitle || 'La Ruleta de Nati'}</CardTitle>
          <CardDescription className="text-lg text-muted-foreground px-4">
            {randomDescription || '¿No sabes qué cocinar? ¡Deja que el destino (y yo) decidamos por ti!'}
          </CardDescription>
        </CardHeader>
        <CardContent className="p-6 space-y-8 flex flex-col items-center">

          <div className="relative w-80 h-80 md:w-96 md:h-96 mx-auto flex items-center justify-center">
            {/* The spinner arrow */}
            <div className="absolute -top-4 left-1/2 -translate-x-1/2 z-20" style={{ filter: 'drop-shadow(0 4px 3px rgba(0,0,0,0.2))' }}>
              <div className="w-0 h-0 border-l-[18px] border-l-transparent border-r-[18px] border-r-transparent border-t-[30px] border-t-primary"></div>
            </div>

            {/* The roulette wheel itself */}
            <div 
              ref={rouletteRef}
              className="absolute w-full h-full rounded-full border-8 border-foreground/30 shadow-inner" 
              style={{ 
                background: conicGradient,
              }}
            >
               {prizePool.map((prize, index) => (
                <div
                  key={prize.id}
                  className="absolute w-full h-full flex justify-center items-start"
                  style={{ transform: `rotate(${index * segmentAngle}deg)` }}
                >
                  <div className="pt-5" style={{ transform: 'translateY(-5%) rotate(180deg)' }}>
                     {prize.type === 'ebook' ? (
                       <Gift className="w-12 h-12 text-primary-foreground/80" style={{ filter: 'drop-shadow(0 2px 2px rgba(0,0,0,0.3))' }} />
                    ) : (
                      prize.image ? (
                        <Image
                          src={prize.image}
                          alt={prize.title}
                          width={60}
                          height={60}
                          className="object-cover rounded-full w-16 h-16 border-2 border-white/50 shadow-md"
                          unoptimized
                        />
                      ) : (
                        <div className='w-16 h-16 rounded-full bg-muted/50 flex items-center justify-center text-primary-foreground/80 font-bold text-xs p-1'>
                          {prize.title.split(' ').slice(0,2).join(' ')}
                        </div>
                      )
                     )}
                  </div>
                </div>
              ))}
            </div>
            
            {/* Center button */}
            <button onClick={handleSpin} disabled={isSpinning} className="absolute w-28 h-28 md:w-36 md:h-36 bg-background rounded-full border-8 border-foreground/30 shadow-inner flex items-center justify-center text-primary z-10 overflow-hidden cursor-pointer hover:scale-105 active:scale-95 transition-transform">
                <RouletteIcon size="lg" />
            </button>
          </div>
          
          <div className="flex justify-center">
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

          <Card className="w-full bg-muted/50 border-dashed">
              <CardContent className="p-4 flex flex-col sm:flex-row justify-around items-center gap-4">
                  <StatCard icon={<Users className="w-5 h-5 text-primary" />} value={`+${stats.spins.toLocaleString()}`} label="Giros hoy" />
                  <StatCard icon={<Gift className="w-5 h-5 text-primary" />} value={`+${stats.prizes.toLocaleString()}`} label="Premios entregados" />
                  <StatCard icon={<Eye className="w-5 h-5 text-primary" />} value={`+${stats.visits.toLocaleString()}`} label="Visitas" />
              </CardContent>
          </Card>

        </CardContent>
      </Card>
      
       <Dialog open={isPrizeModalOpen} onOpenChange={setIsPrizeModalOpen}>
        <DialogContent className="max-w-md p-0 overflow-hidden rounded-2xl shadow-2xl">
          {selectedPrize && (
            <>
              <DialogHeader className="p-6 pb-0">
                <div className="flex items-center gap-3 mb-2">
                    <Sparkles className="w-6 h-6 text-primary" />
                    <DialogTitle className="text-2xl font-bold text-left !m-0">¡Y el premio es...!</DialogTitle>
                </div>
              </DialogHeader>
              <div className="p-6 pt-2">
                {selectedPrize.type === 'recipe' ? (
                    <RecipeCard recipe={selectedPrize} />
                ) : (
                    <EbookCard ebook={selectedPrize} />
                )}
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
