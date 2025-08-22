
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

const getPrizes = (): Prize[] => {
    // Use a fixed list of recipes to ensure consistency and avoid sync issues.
    const fixedRecipeIds = [
        'pollo-caprese-de-supermercado',
        'tacos-de-carnitas-caseros',
        'ensalada-cesar-con-pollo-crujiente',
        'melomisu',
        'tosta-de-pollo-a-limon',
        'peras-asadas-queso-azul',
        'vasitos-yogur-melocoton-asado'
    ];
    
    const fixedRecipes = fixedRecipeIds
        .map(id => allRecipes.find(r => r.id === id))
        .filter((r): r is Recipe => !!r) // Filter out any undefined recipes
        .map(r => ({ ...r, type: 'recipe' as const }));

    const ebookPrize = prizeEbooks.length > 0 ? { ...prizeEbooks[0], type: 'ebook' as const } : undefined;

    const prizes: Prize[] = [...fixedRecipes];
    if (ebookPrize) {
        prizes.push(ebookPrize);
    }
    
    // Do NOT shuffle the prizes. The order must be consistent.
    return prizes;
};


export default function RoulettePage() {
  const [isSpinning, setIsSpinning] = useState(false);
  const [isPrizeModalOpen, setIsPrizeModalOpen] = useState(false);
  const [selectedPrize, setSelectedPrize] = useState<Prize | null>(null);
  const [stats, setStats] = useState({ spins: 0, prizes: 0, visits: 0 });
  const [randomTitle, setRandomTitle] = useState('');
  const [randomDescription, setRandomDescription] = useState('');
  
  const [prizePool, setPrizePool] = useState<Prize[]>([]);
  
  const rouletteRef = useRef<HTMLDivElement>(null);
  const currentRotation = useRef(0);

  useEffect(() => {
    setPrizePool(getPrizes());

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

    const winningPrizeIndex = Math.floor(Math.random() * prizePool.length);
    const winningPrize = prizePool[winningPrizeIndex];
    
    const fullRotations = 5 * 360;
    // Correct calculation to land in the middle of the segment
    const stopAngle = winningPrizeIndex * segmentAngle + (segmentAngle / 2);
    const targetRotation = fullRotations + (360 - stopAngle);

    const finalRotation = currentRotation.current + targetRotation;

    if (rouletteRef.current) {
        // Reset transition to apply new transform instantly
        rouletteRef.current.style.transition = 'none';
        // Apply the current rotation state (modulo 360 to avoid huge numbers)
        rouletteRef.current.style.transform = `rotate(${currentRotation.current % 360}deg)`;
        
        // Force a reflow, so the browser recognizes the change
        rouletteRef.current.offsetHeight; 
        
        // Re-enable transition and apply the final rotation
        rouletteRef.current.style.transition = 'transform 6s cubic-bezier(0.25, 1, 0.5, 1)';
        rouletteRef.current.style.transform = `rotate(${finalRotation}deg)`;
    }

    currentRotation.current = finalRotation;
    
    setTimeout(() => {
      setSelectedPrize(winningPrize);
      setIsPrizeModalOpen(true);
      setIsSpinning(false);
      updateAndSaveStats(stats.spins + 1, stats.prizes + 1, stats.visits + 1);
    }, 6050);
  };

  return (
    <div className="animate-fade-in-up flex flex-col items-center justify-center h-full text-center p-4 no-scrollbar">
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
                  className="absolute top-0 left-1/2 w-1/2 h-1/2 origin-bottom-left flex justify-center items-start"
                  style={{ transform: `rotate(${index * segmentAngle}deg)` }}
                >
                  <div 
                    className="absolute text-center"
                    style={{ transform: `rotate(${segmentAngle / 2}deg) translateY(35px) rotate(-${segmentAngle / 2}deg) rotate(-${index * segmentAngle}deg)`}}
                    >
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

    

    