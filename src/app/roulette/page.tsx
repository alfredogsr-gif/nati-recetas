
'use client';

import { useState, useEffect, useRef } from 'react';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Loader2, Gift, Users, Eye } from "lucide-react";
import type { Recipe } from '@/lib/recipes';
import { allRecipes } from '@/lib/recipes';
import { prizeEbooks, giftEbook, type Ebook } from '@/lib/ebooks';
import { RouletteIcon } from '@/components/roulette-icon';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import Image from 'next/image';
import Link from 'next/link';

type Prize = (Recipe | Ebook) & { type: 'recipe' | 'ebook' };

const rouletteColors = [
    '#ffadad', '#ffd6a5', '#fdffb6', '#caffbf',
    '#9bf6ff', '#a0c4ff', '#bdb2ff', '#ffc6ff', '#e0c6ff'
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

const baseRecipePrizes: Prize[] = [
    allRecipes.find(r => r.id === 'tacos-de-carnitas-caseros'),
    allRecipes.find(r => r.id === 'tarta-horchata-fartons'),
    allRecipes.find(r => r.id === 'pollo-caprese-de-supermercado'),
    allRecipes.find(r => r.id === 'sandwich-pollo-asado-citrus-alioli-lima'),
    allRecipes.find(r => r.id === 'huevos-rancheros-a-tu-bola'),
    allRecipes.find(r => r.id === 'tosta-de-pollo-a-limon'),
    allRecipes.find(r => r.id === 'melomisu')
]
.filter((p): p is Recipe => !!p)
.map(p => ({ ...p, type: 'recipe' as const }));


export default function RoulettePage() {
  const [isSpinning, setIsSpinning] = useState(false);
  const [stats, setStats] = useState({ spins: 0, prizes: 0, visits: 0 });
  const [randomTitle, setRandomTitle] = useState('');
  const [randomDescription, setRandomDescription] = useState('');
  const [prizePool, setPrizePool] = useState<Prize[]>([]);
  const [winningPrize, setWinningPrize] = useState<Prize | null>(null);
  
  const rouletteRef = useRef<HTMLDivElement>(null);
  const rotationRef = useRef(0);

  useEffect(() => {
    // --- Stats Logic ---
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
    const newStats = { spins: currentSpins, prizes: currentPrizes, visits: currentVisits, timestamp: now };
    setStats(newStats);
    try {
        localStorage.setItem('rouletteStats_v1', JSON.stringify(newStats));
    } catch (error) {
        console.error("Failed to save initial stats to localStorage", error);
    }
    
    // --- Title/Description Logic ---
    setRandomTitle(rouletteTitles[Math.floor(Math.random() * rouletteTitles.length)]);
    setRandomDescription(rouletteDescriptions[Math.floor(Math.random() * rouletteDescriptions.length)]);

    // --- Prize Logic ---
    const getPrizes = () => {
        let finalPrizes: Prize[] = [...baseRecipePrizes];
        const prizeEbook = prizeEbooks[0];

        try {
            const myEbookIds: string[] = JSON.parse(localStorage.getItem('myEbooks') || '[]');
            
            // Add the welcome gift ebook if the user doesn't have it
            if (giftEbook && !myEbookIds.includes(giftEbook.id)) {
                const welcomeEbookWithTpe: Prize = { ...giftEbook, type: 'ebook' };
                finalPrizes.unshift(welcomeEbookWithTpe);
            }

            // Add the exclusive prize ebook if the user doesn't have it
            if (prizeEbook && !myEbookIds.includes(prizeEbook.id)) {
                const prizeEbookWithTpe: Prize = { ...prizeEbook, type: 'ebook' };
                finalPrizes.unshift(prizeEbookWithTpe);
            }

        } catch (e) {
            console.error("Error reading ebooks from localStorage", e);
             if (prizeEbook) {
                const prizeEbookWithTpe: Prize = { ...prizeEbook, type: 'ebook' };
                finalPrizes.unshift(prizeEbookWithTpe);
            }
             if (giftEbook) {
                const welcomeEbookWithTpe: Prize = { ...giftEbook, type: 'ebook' };
                finalPrizes.unshift(welcomeEbookWithTpe);
            }
        }
        
        setPrizePool(finalPrizes);
    }
    getPrizes();
  }, []);

  const segments = prizePool.length;
  if (segments === 0) return null; // Don't render if no prizes
  const segmentAngle = 360 / segments;

  const gradientParts = Array.from({ length: segments }).map((_, index) => {
    const color = rouletteColors[index % rouletteColors.length];
    const startAngle = index * segmentAngle;
    const endAngle = (index + 1) * segmentAngle;
    return `${color} ${startAngle}deg ${endAngle}deg`;
  }).join(', ');

  const conicGradient = `conic-gradient(${gradientParts})`;

  const updateAndSaveStats = (newSpins: number, newVisits: number, hasWon: boolean) => {
    const newPrizes = hasWon ? stats.prizes + 1 : stats.prizes;
    const newStats = { ...stats, spins: newSpins, visits: newVisits, prizes: newPrizes, timestamp: Date.now() };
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
    setWinningPrize(null);
    
    const winningSegmentIndex = Math.floor(Math.random() * prizePool.length);
    
    const baseRotation = 5 * 360; 
    const winningAngle = (winningSegmentIndex * segmentAngle);
    const targetAngle = winningAngle + (segmentAngle / 2);
    const finalRotation = baseRotation + (360 - targetAngle);
    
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
      const prize = prizePool[winningSegmentIndex];
      updateAndSaveStats(stats.spins + 1, stats.visits + 1, !!prize);
      if (prize) {
        setWinningPrize(prize);
        if (prize.type === 'ebook') {
            try {
                const myEbookIds: string[] = JSON.parse(localStorage.getItem('myEbooks') || '[]');
                if (!myEbookIds.includes(prize.id)) {
                    myEbookIds.push(prize.id);
                    localStorage.setItem('myEbooks', JSON.stringify(myEbookIds));
                }
            } catch (e) {
                console.error("Error saving ebook prize", e);
            }
        }
      }
      setIsSpinning(false);
    }, 6050);
  };

  const PrizeImage = ({ prize, index, radius }: { prize: Prize | null, index: number, radius: number }) => {
    if (!prize) return null;
    
    const angle = (segmentAngle * index) + (segmentAngle / 2); // Center in segment
    const x = radius * Math.cos((angle - 90) * Math.PI / 180); // adjust for 12 o'clock start
    const y = radius * Math.sin((angle - 90) * Math.PI / 180);

    return (
      <div 
        className="absolute w-14 h-14 top-1/2 left-1/2"
        style={{
          transform: `translate(-50%, -50%) translate(${x}px, ${y}px) rotate(${angle}deg)`,
        }}
      >
        <div 
          className="relative w-full h-full bg-white/70 backdrop-blur-sm rounded-full shadow-md flex items-center justify-center p-1"
          style={{ transform: `rotate(${-angle}deg)`}} // Counter-rotate the prize
        >
          {prize.type === 'recipe' ? (
            <Image
              src={prize.image}
              alt={prize.title}
              width={52}
              height={52}
              className="rounded-full object-cover"
            />
          ) : (
             <Gift className="w-8 h-8 text-primary" />
          )}
        </div>
      </div>
    );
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
            
            <div 
              ref={rouletteRef}
              className="relative w-full h-full rounded-full border-8 border-background bg-white shadow-inner"
              style={{ background: conicGradient }}
            >
                {prizePool.map((prize, index) => {
                    const wheelRadius = rouletteRef.current ? rouletteRef.current.offsetWidth / 2 : 144;
                    const prizeRadius = wheelRadius * 0.65;
                    return (
                      <PrizeImage key={prize?.id || index} prize={prize} index={index} radius={prizeRadius} />
                    )
                })}
            </div>

            <button onClick={handleSpin} disabled={isSpinning} className="absolute w-24 h-24 md:w-32 md:h-32 flex items-center justify-center rounded-full bg-white/50 backdrop-blur-sm shadow-xl z-10 cursor-pointer hover:scale-105 active:scale-95 transition-transform disabled:opacity-50 disabled:cursor-not-allowed">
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

      <Dialog open={!!winningPrize} onOpenChange={() => setWinningPrize(null)}>
        <DialogContent className="max-w-md p-0 overflow-hidden rounded-2xl shadow-2xl">
          {winningPrize && (
            <>
              <div className="relative h-64 w-full">
                <Image
                  src={winningPrize.image}
                  alt={winningPrize.title}
                  fill
                  style={{objectFit: 'cover'}}
                />
                 <div className="absolute top-4 left-4 bg-primary text-primary-foreground px-3 py-1 rounded-full text-sm font-bold shadow-lg">
                    ¡PREMIO!
                </div>
              </div>
              <div className="p-6 text-center">
                <DialogHeader>
                    <DialogTitle className="text-2xl font-bold">{winningPrize.title}</DialogTitle>
                    <DialogDescription className="text-muted-foreground text-base pt-2">
                        {winningPrize.description}
                    </DialogDescription>
                </DialogHeader>
                <Button asChild className="w-full mt-4">
                    {winningPrize.type === 'ebook' ? (
                         <a href={winningPrize.href} target="_blank" rel="noopener noreferrer">Descargar E-book</a>
                    ) : (
                        <Link href={winningPrize.href}>Ver Receta</Link>
                    )}
                </Button>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
    

    

    

    