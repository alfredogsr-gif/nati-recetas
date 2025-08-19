
'use client';

import { useState, useEffect } from 'react';
import { Moon, Sun } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';

const lightModePhrases = [
  "¡A cocinar con la luz del día!",
  "Un poco de sol para tus recetas.",
  "¡Que se haga la luz en la cocina!",
  "Modo cocina de día: ¡a brillar!",
];

const darkModePhrases = [
  "A encender los fogones... en modo oscuro.",
  "¿Listo para un toque de misterio?",
  "Modo chef nocturno activado.",
  "Las mejores recetas se cocinan a fuego lento... y con poca luz.",
];

export function ThemeToggle() {
  const [theme, setTheme] = useState<'light' | 'dark'>('light');
  const [mounted, setMounted] = useState(false);
  const [tooltipText, setTooltipText] = useState('');

  useEffect(() => {
    const savedTheme = localStorage.getItem('theme') as 'light' | 'dark' | null;
    const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    
    const currentTheme = savedTheme || (systemPrefersDark ? 'dark' : 'light');
    setTheme(currentTheme);
    setTooltipText(getTooltipText(currentTheme === 'light' ? 'dark' : 'light'));
    
    setMounted(true);
  }, []);

  const getTooltipText = (nextTheme: 'light' | 'dark') => {
    const phrases = nextTheme === 'light' ? lightModePhrases : darkModePhrases;
    return phrases[Math.floor(Math.random() * phrases.length)];
  };

  useEffect(() => {
    if (mounted) {
      if (theme === 'dark') {
        document.documentElement.classList.add('dark');
        localStorage.setItem('theme', 'dark');
      } else {
        document.documentElement.classList.remove('dark');
        localStorage.setItem('theme', 'light');
      }
      setTooltipText(getTooltipText(theme === 'light' ? 'dark' : 'light'));
    }
  }, [theme, mounted]);
  
  const toggleTheme = () => {
    setTheme(prevTheme => (prevTheme === 'light' ? 'dark' : 'light'));
  };

  if (!mounted) {
    return <Skeleton className="h-10 w-10 rounded-full" />;
  }

  return (
    <TooltipProvider>
      <Tooltip>
        <TooltipTrigger asChild>
          <Button variant="ghost" size="icon" onClick={toggleTheme} aria-label="Toggle theme">
            {theme === 'light' ? <Moon className="h-5 w-5" /> : <Sun className="h-5 w-5" />}
          </Button>
        </TooltipTrigger>
        <TooltipContent>
          <p>{tooltipText}</p>
        </TooltipContent>
      </Tooltip>
    </TooltipProvider>
  );
}
