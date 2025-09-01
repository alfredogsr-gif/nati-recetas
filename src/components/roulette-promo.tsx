
'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowRight, Users, Gift, Eye } from "lucide-react";
import Link from 'next/link';
import { RouletteIcon } from './roulette-icon';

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

const ROULETTE_STATS_KEY = 'rouletteStats_v1';

export function RoulettePromo() {
  const [stats, setStats] = useState({ spins: 0, prizes: 0, visits: 0 });
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
    if (typeof window === 'undefined') return;

    let storedStats;
    try {
      storedStats = JSON.parse(localStorage.getItem(ROULETTE_STATS_KEY) || '{}');
    } catch (e) {
      storedStats = {};
    }

    const now = Date.now();
    let {
        spins = 1400 + Math.floor(Math.random() * 200),
        prizes = 150 + Math.floor(Math.random() * 50),
        visits = 8000 + Math.floor(Math.random() * 1000),
        timestamp = now
    } = storedStats;
    
    if (storedStats.timestamp) {
        const hoursPassed = (now - storedStats.timestamp) / (1000 * 60 * 60);
        spins += Math.floor(Math.random() * 5 * hoursPassed);
        prizes += Math.floor(Math.random() * 1 * hoursPassed);
        visits += Math.floor(Math.random() * 10 * hoursPassed);
    }
    
    setStats({ spins, prizes, visits });
  }, []);

  if (!isMounted || stats.visits === 0) {
    return null; 
  }

  return (
    <Card className="bg-muted/50 border-primary/20 border-dashed shadow-none hover:border-primary/40 hover:bg-muted transition-all group">
      <CardContent className="p-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">
          <div className="flex items-center gap-4">
            <RouletteIcon size="md" />
            <div>
              <h3 className="text-lg font-bold text-foreground">¡La Ruleta está que arde!</h3>
              <p className="text-muted-foreground text-sm">¿Te atreves a probar suerte? ¡Hay recetas y premios esperándote!</p>
            </div>
          </div>
          <Link href="/roulette" className="w-full md:w-auto">
            <Button className="shrink-0 w-full md:w-auto" variant="default">
              ¡Girar la Ruleta! <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
            </Button>
          </Link>
        </div>
        
        <div className="mt-6 pt-6 border-t border-primary/10 flex flex-wrap justify-center items-center gap-x-6 gap-y-4">
            <StatCard icon={<Users className="w-5 h-5 text-primary" />} value={`+${stats.spins.toLocaleString()}`} label="Giros hoy" />
            <StatCard icon={<Gift className="w-5 h-5 text-primary" />} value={`+${stats.prizes.toLocaleString()}`} label="Premios entregados" />
            <StatCard icon={<Eye className="w-5 h-5 text-primary" />} value={`+${stats.visits.toLocaleString()}`} label="Visitas" />
        </div>
      </CardContent>
    </Card>
  );
}
