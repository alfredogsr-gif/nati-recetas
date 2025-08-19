
'use client';

import { useState, useEffect } from 'react';
import { Moon, Sun } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';

const lightModePhrases = [
  "¡A cocinar con la luz del día!",
  "Un poco de sol para tus recetas.",
  "Hoy se come con alegría y buena luz.",
  "Modo cocina de día: ¡a brillar!",
  "La vida es corta, relame el plato.",
  "Advertencia: hoy la cocina echa chispas.",
  "Si la vida te da limones, pide sal y tequila."
];

const darkModePhrases = [
  "A encender los fogones... en modo oscuro.",
  "¿Listo para un toque de misterio culinario?",
  "Modo chef nocturno activado.",
  "Las mejores recetas se cocinan a fuego lento... y con poca luz.",
  "Mi cocina es un caos, pero un caos delicioso.",
  "Cocinar de noche es mi superpoder secreto.",
  "No cuento calorías, cuento recuerdos."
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
    setPhrase(getNewPhrase(currentTheme === 'light' ? 'dark' : 'light'));
    
    setMounted(true);
  }, []);

  const getNewPhrase = (newTheme: 'light' | 'dark') => {
    const phrases = newTheme === 'light' ? lightModePhrases : darkModePhrases;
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
    }
  }, [theme, mounted]);
  
  const toggleTheme = () => {
    const newTheme = theme === 'light' ? 'dark' : 'light';
    setTheme(newTheme);
    setPhrase(getNewPhrase(newTheme));
  };

  if (!mounted) {
    return <Skeleton className="h-10 w-28 rounded-full" />;
  }

  return (
    <div className="flex items-center gap-2">
       <span className="text-sm text-muted-foreground hidden sm:inline-block">{phrase}</span>
       <Button variant="ghost" size="icon" onClick={toggleTheme} aria-label="Toggle theme">
        {theme === 'light' ? <Moon className="h-5 w-5" /> : <Sun className="h-5 w-5" />}
      </Button>
    </div>
  );
}
