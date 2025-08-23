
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

const getPrizes = (): (Prize | null)[] => {
  const prizes: (Prize | null)[] = Array(8).fill(null);
  
  const melomisuRecipe = allRecipes.find(r => r.id === 'melomisu');
  if (melomisuRecipe) {
    prizes[0] = { ...melomisuRecipe, type: 'recipe' }; // Top slice (pink)
  }

  const ebookPrize = prizeEbooks[0];
  if (ebookPrize) {
      prizes[2] = { ...ebookPrize, type: 'ebook' }; // light yellow
  }

  const tacosRecipe = allRecipes.find(r => r.id === 'tacos-de-carnitas-caseros');
  if (tacosRecipe) {
    prizes[4] = { ...tacosRecipe, type: 'recipe' }; // light blue
  }

  const tartaHorchata = allRecipes.find(r => r.id === 'tarta-horchata-fartons');
  if (tartaHorchata) {
      prizes[6] = { ...tartaHorchata, type: 'recipe' }; // light purple
  }

  return prizes;
};


export default function RoulettePage() {
  const [isSpinning, setIsSpinning] = useState(false);
  const [isPrizeModalOpen, setIsPrizeModalOpen] = useState(false);
  const [selectedPrize, setSelectedPrize] = useState<Prize | null>(null);
  const [stats, setStats] = useState({ spins: 0, prizes: 0, visits: 0 });
  const [randomTitle, setRandomTitle] = useState('');
  const [randomDescription, setRandomDescription] = useState('');
  
  const [prizePool, setPrizePool] = useState<(Prize | null)[]>([]);
  
  const rouletteRef = useRef<HTMLDivElement>(null);
  const rotationRef = useRef(0);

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

  const segments = prizePool.length > 0 ? prizePool.length : 8;
  const segmentAngle = 360 / segments;

  const gradientParts = Array.from({ length: segments }).map((_, index) => {
    const color = rouletteColors[index % rouletteColors.length];
    const startAngle = index * segmentAngle;
    const endAngle = (index + 1) * segmentAngle;
    return `${color} ${startAngle}deg ${endAngle}deg`;
  }).join(', ');

  const conicGradient = `conic-gradient(${gradientParts})`;

  const updateAndSaveStats = (newSpins: number, hasWon: boolean, newVisits: number) => {
    const newPrizes = hasWon ? stats.prizes + 1 : stats.prizes;
    const newStats = { spins: newSpins, prizes: newPrizes, visits: newVisits, timestamp: Date.now() };
    setStats(newStats);
    try {
      localStorage.setItem('rouletteStats_v1', JSON.stringify(newStats));
    } catch (error) {
      console.error("Failed to save stats to localStorage", error);
    }
  };


  const handleSpin = () => {
    if (isSpinning) return;

    setIsSpinning(true);
    setSelectedPrize(null);
    
    const winningPrizeIndex = Math.floor(Math.random() * segments);
    
    const randomOffset = (Math.random() - 0.5) * (segmentAngle * 0.8);
    const targetAngle = winningPrizeIndex * segmentAngle + segmentAngle / 2 + randomOffset;
    
    const baseRotation = 5 * 360; 
    const finalRotation = baseRotation + targetAngle;
    
    if (rouletteRef.current) {
        const currentRotation = rotationRef.current % 360;
        rouletteRef.current.style.transition = 'none';
        rouletteRef.current.style.transform = `rotate(${currentRotation}deg)`;
        
        rouletteRef.current.offsetHeight; 
        
        rouletteRef.current.style.transition = 'transform 6s cubic-bezier(0.25, 1, 0.5, 1)';
        rouletteRef.current.style.transform = `rotate(${finalRotation}deg)`;
        
        rotationRef.current = finalRotation;
    }
    
    setTimeout(() => {
      const actualWinningPrize = prizePool[winningPrizeIndex];
      if (actualWinningPrize) {
        setSelectedPrize(actualWinningPrize);
        setIsPrizeModalOpen(true);
      }
      updateAndSaveStats(stats.spins + 1, !!actualWinningPrize, stats.visits + 1);
      setIsSpinning(false);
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
            
            <div className="absolute top-0 mt-[-2px] left-1/2 -translate-x-1/2 z-20" style={{ filter: 'drop-shadow(0 4px 3px rgba(0,0,0,0.2))' }}>
              <div className="w-0 h-0 border-l-[18px] border-l-transparent border-r-[18px] border-r-transparent border-t-[30px] border-t-primary"></div>
            </div>
            
            <div className="absolute inset-0 w-full h-full pointer-events-none rounded-full">
              <div 
                ref={rouletteRef}
                className="relative w-full h-full rounded-full border-8 border-background bg-white shadow-inner"
                style={{ background: conicGradient }}
              >
                {Array.from({ length: segments }).map((_, index) => (
                    <div
                        key={index}
                        className="absolute top-0 left-1/2 w-[2px] h-1/2 bg-foreground/20 origin-bottom z-0"
                        style={{
                            transform: `rotate(${index * segmentAngle}deg)`,
                        }}
                    />
                ))}
              </div>
            </div>

            {/* Static Prize Images Layer */}
            <div className="absolute inset-0 w-full h-full z-10 pointer-events-none rounded-full">
              {prizePool.map((prize, index) => {
                  if (!prize) return null;
                  const angle = index * segmentAngle;
                  const radius = '35%'; // Adjust this to position prizes
                  return (
                      <div
                          key={index}
                          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-16 h-16 flex items-center justify-center"
                          style={{
                              transform: `rotate(${angle + segmentAngle / 2}deg) translateY(-${radius}) rotate(-${angle + segmentAngle / 2}deg)`,
                          }}
                      >
                          <div className="absolute rounded-full overflow-hidden shadow-lg p-1 bg-white/50 backdrop-blur-sm">
                              <Image
                                  src={prize.image}
                                  alt={prize.title}
                                  width={56}
                                  height={56}
                                  className="rounded-full object-cover w-14 h-14"
                              />
                          </div>
                      </div>
                  );
              })}
            </div>
            
            <button onClick={handleSpin} disabled={isSpinning || prizePool.filter(p=>p).length === 0} className="absolute w-24 h-24 md:w-32 md:h-32 flex items-center justify-center rounded-full bg-white/50 backdrop-blur-sm shadow-xl z-30 cursor-pointer hover:scale-105 active:scale-95 transition-transform disabled:opacity-50 disabled:cursor-not-allowed">
                <RouletteIcon size="lg" />
            </button>
          </div>
          
          <div className="flex justify-center">
            <Button onClick={handleSpin} disabled={isSpinning || prizePool.filter(p=>p).length === 0} size="lg" className="text-lg font-bold min-w-[200px] rounded-full shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all duration-150">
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
