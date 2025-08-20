
'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowRight, Users, Gift, Eye, ZoomIn } from "lucide-react";
import Link from 'next/link';
import Image from 'next/image';
import { prizeEbooks } from '@/lib/ebooks';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

const prizeEbook = prizeEbooks[0];

const RouletteIcon = () => (
    <div 
      className="w-12 h-12 rounded-full flex items-center justify-center shrink-0"
      style={{
        padding: '4px',
        background: 'conic-gradient(from 180deg at 50% 50%, #ffadad, #ffd6a5, #fdffb6, #caffbf, #9bf6ff, #a0c4ff, #bdb2ff, #ffc6ff, #ffadad)',
      }}
    >
        <Image 
            src="https://natirecetascaseras.wordpress.com/wp-content/uploads/2025/07/logo-estudio-de-diseno-circular-femenino-rosa-y-negro-2.png" 
            alt="Ruleta"
            width={40}
            height={40}
            className="rounded-full bg-background"
        />
    </div>
);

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

export function RoulettePromo() {
  const [stats, setStats] = useState({ spins: 0, prizes: 0, visits: 0 });

  useEffect(() => {
     let storedStats;
    try {
      storedStats = JSON.parse(localStorage.getItem('rouletteStats_v1') || '{}');
    } catch (e) {
      storedStats = {};
    }

    const now = Date.now();
    const oneDay = 24 * 60 * 60 * 1000;

    if (storedStats.timestamp && (now - storedStats.timestamp < oneDay)) {
        // Less than a day, increment slowly based on time passed
        const hoursPassed = (now - storedStats.timestamp) / (1000 * 60 * 60);
        storedStats.spins += Math.floor(Math.random() * 5 * hoursPassed);
        storedStats.prizes += Math.floor(Math.random() * 1 * hoursPassed);
        storedStats.visits += Math.floor(Math.random() * 10 * hoursPassed);
        setStats(storedStats);
    } else {
        // First visit or more than a day ago, generate new base stats
        const newStats = {
            spins: 1400 + Math.floor(Math.random() * 200),
            prizes: 150 + Math.floor(Math.random() * 50),
            visits: 8000 + Math.floor(Math.random() * 1000),
            timestamp: now,
        };
        setStats(newStats);
        localStorage.setItem('rouletteStats_v1', JSON.stringify(newStats));
    }
  }, []);

  if (stats.visits === 0 || !prizeEbook) {
    return null; 
  }

  return (
    <Dialog>
      <Card className="bg-muted/50 border-primary/20 border-dashed shadow-none hover:border-primary/40 hover:bg-muted transition-all group">
        <CardContent className="p-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">
            <div className="flex items-center gap-4">
              <RouletteIcon />
              <div>
                <h3 className="text-lg font-bold text-foreground">¡La Ruleta está que arde!</h3>
                <p className="text-muted-foreground text-sm">¿Te atreves a probar suerte? ¡Hay premios esperándote!</p>
              </div>
            </div>
            <Link href="/roulette" className="w-full md:w-auto">
              <Button className="shrink-0 w-full md:w-auto" variant="default">
                ¡Girar la Ruleta! <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
          </div>
          
          <div className="mt-6 pt-6 border-t border-primary/10 flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="flex flex-wrap justify-center items-center gap-4">
              <StatCard icon={<Users className="w-5 h-5 text-primary" />} value={`+${stats.spins.toLocaleString()}`} label="Giros hoy" />
              <StatCard icon={<Gift className="w-5 h-5 text-primary" />} value={`+${stats.prizes.toLocaleString()}`} label="Premios entregados" />
              <StatCard icon={<Eye className="w-5 h-5 text-primary" />} value={`+${stats.visits.toLocaleString()}`} label="Visitas" />
            </div>

            <DialogTrigger asChild>
                <div className="text-center cursor-pointer" onClick={(e) => e.stopPropagation()}>
                    <p className="text-sm font-semibold text-foreground mb-2">¡Gana el e-book del mes!</p>
                    <div className="relative w-24 h-24 mx-auto">
                        <Image 
                            src={prizeEbook.image}
                            alt={prizeEbook.title}
                            width={100}
                            height={100}
                            className="rounded-md shadow-lg object-cover w-full h-full"
                        />
                        <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity rounded-md">
                            <ZoomIn className="w-8 h-8 text-white" />
                        </div>
                    </div>
                </div>
            </DialogTrigger>
          </div>
        </CardContent>
      </Card>

      <DialogContent className="max-w-md p-0 overflow-hidden rounded-2xl shadow-2xl" onClick={(e) => e.stopPropagation()}>
          <div className="relative h-64 w-full">
            <Image
              src={prizeEbook.image}
              alt={prizeEbook.title}
              layout="fill"
              objectFit="cover"
            />
          </div>
          <div className="p-6">
            <DialogHeader>
                <DialogTitle className="text-2xl font-bold">{prizeEbook.title}</DialogTitle>
                <DialogDescription className="text-muted-foreground text-base pt-2">
                    {prizeEbook.description}
                </DialogDescription>
            </DialogHeader>
            <Link href="/roulette" className="mt-4 block">
                <Button className="w-full" asChild>
                    <div className="flex items-center">
                        <div 
                        className="w-6 h-6 rounded-full flex items-center justify-center shrink-0 mr-2"
                        style={{
                            padding: '2px',
                            background: 'conic-gradient(from 180deg at 50% 50%, #ffadad, #ffd6a5, #fdffb6, #caffbf, #9bf6ff, #a0c4ff, #bdb2ff, #ffc6ff, #ffadad)',
                        }}
                        >
                            <Image 
                                src="https://natirecetascaseras.wordpress.com/wp-content/uploads/2025/07/logo-estudio-de-diseno-circular-femenino-rosa-y-negro-2.png" 
                                alt="Ruleta"
                                width={20}
                                height={20}
                                className="rounded-full bg-background"
                            />
                        </div>
                        <span>Probar suerte en la ruleta</span>
                    </div>
                </Button>
            </Link>
          </div>
      </DialogContent>
    </Dialog>
  );
}
