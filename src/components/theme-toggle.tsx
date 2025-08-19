
'use client';

import { useState, useEffect } from 'react';
import { Moon, Sun } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from './ui/tooltip';

const themePhrases = [
    "Para los que cocinan de noche... 🌙",
    "¡Modo oscuro activado! Que no se te queme nada.",
    "Para ver las recetas con otros ojos... ✨",
    "¡Que la luz te acompañe en la cocina!",
    "Modo diurno: para los que leen la receta con el sol."
];

export function ThemeToggle() {
  const [theme, setTheme] = useState<'light' | 'dark'>('light');
  const [mounted, setMounted] = useState(false);
  const [phrase, setPhrase] = useState('');

  useEffect(() => {
    const savedTheme = localStorage.getItem('theme') as 'light' | 'dark' | null;
    const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    const currentTheme = savedTheme || (systemPrefersDark ? 'dark' : 'light');
    setTheme(currentTheme);
    setMounted(true);
  }, []);

  useEffect(() => {
    if (mounted) {
      if (theme === 'dark') {
        document.documentElement.classList.add('dark');
        localStorage.setItem('theme', 'dark');
      } else {
        document.documentElement.classList.remove('dark');
        localStorage.setItem('theme', 'light');
      }
    }
  }, [theme, mounted]);
  
  const toggleTheme = () => {
    setTheme(theme === 'light' ? 'dark' : 'light');
    const randomPhrase = themePhrases[Math.floor(Math.random() * themePhrases.length)];
    setPhrase(randomPhrase);
  };

  if (!mounted) {
    return <Skeleton className="h-10 w-10 rounded-full" />;
  }

  return (
    <TooltipProvider>
      <Tooltip open={!!phrase} onOpenChange={(open) => !open && setPhrase('')}>
        <TooltipTrigger asChild>
          <Button variant="ghost" size="icon" onClick={toggleTheme} aria-label="Toggle theme">
            {theme === 'light' ? <Moon className="h-5 w-5" /> : <Sun className="h-5 w-5" />}
          </Button>
        </TooltipTrigger>
        <TooltipContent>
          <p>{phrase}</p>
        </TooltipContent>
      </Tooltip>
    </TooltipProvider>
  );
}
