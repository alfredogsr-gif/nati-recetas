
'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Dices, ArrowRight, Users, Gift, Eye } from "lucide-react";
import Link from 'next/link';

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
    // Generate fake stats on client mount to avoid hydration mismatch
    setStats({
      spins: 1400 + Math.floor(Math.random() * 200),
      prizes: 150 + Math.floor(Math.random() * 50),
      visits: 8000 + Math.floor(Math.random() * 1000),
    });
  }, []);


  if (stats.visits === 0) {
    return null; // Don't render server-side or until the number is generated
  }

  return (
    <Link href="/roulette" className="block group">
        <Card className="bg-muted/50 border-primary/20 border-dashed shadow-none hover:border-primary/40 hover:bg-muted transition-all">
            <CardContent className="p-6">
                <div className="flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">
                     <div className="flex items-center gap-4">
                        <Dices className="w-12 h-12 text-primary/80 shrink-0" />
                        <div>
                            <h3 className="text-lg font-bold text-foreground">¡La Ruleta está que arde!</h3>
                            <p className="text-muted-foreground text-sm">¿Te atreves a probar suerte? ¡Hay premios esperándote!</p>
                        </div>
                    </div>
                    <Button className="mt-2 md:mt-0 shrink-0" variant="default">
                        ¡Girar la Ruleta! <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                    </Button>
                </div>
                 <div className="mt-6 pt-6 border-t border-primary/10 flex flex-wrap justify-around items-center gap-4">
                  <StatCard icon={<Users className="w-5 h-5 text-primary" />} value={`+${stats.spins.toLocaleString()}`} label="Giros hoy" />
                  <StatCard icon={<Gift className="w-5 h-5 text-primary" />} value={`+${stats.prizes.toLocaleString()}`} label="Premios entregados" />
                  <StatCard icon={<Eye className="w-5 h-5 text-primary" />} value={`+${stats.visits.toLocaleString()}`} label="Visitas" />
              </div>
            </CardContent>
        </Card>
    </Link>
  );
}
