
'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Dices, ArrowRight } from "lucide-react";
import Link from 'next/link';

export function RoulettePromo() {
  const [visitors, setVisitors] = useState(0);

  useEffect(() => {
    // Generate a random-ish number on client mount to avoid hydration mismatch
    // and make it feel "live".
    setVisitors(8000 + Math.floor(Math.random() * 1000));
  }, []);

  if (visitors === 0) {
    return null; // Don't render server-side or until the number is generated
  }

  return (
    <Link href="/roulette" className="block group">
        <Card className="bg-muted/50 border-primary/20 border-dashed shadow-none hover:border-primary/40 hover:bg-muted transition-all">
            <CardContent className="p-6 flex flex-col md:flex-row items-center justify-between gap-4 text-center md:text-left">
                <div className="flex items-center gap-4">
                    <Dices className="w-12 h-12 text-primary/80 shrink-0" />
                    <div>
                        <h3 className="text-lg font-bold text-foreground">¡Más de {visitors.toLocaleString()} personas han girado la ruleta hoy!</h3>
                        <p className="text-muted-foreground text-sm">¿Te atreves a probar suerte? ¡Hay premios esperándote!</p>
                    </div>
                </div>
                <Button className="mt-2 md:mt-0" variant="default">
                    ¡Girar la Ruleta! <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                </Button>
            </CardContent>
        </Card>
    </Link>
  );
}
