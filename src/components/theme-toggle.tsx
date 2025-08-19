
'use client';

import { useState, useEffect } from 'react';
import { Moon, Sun, Youtube } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';

const youtubePhrases = [
  "¿Has visto ya la última receta en YouTube? 👀",
  "Mis recetas, pero en vídeo. ¡Dale al play! 🎬",
  "Spoiler: en YouTube me mancho más las manos. 😉",
  "Si una imagen vale más que mil palabras, un vídeo ya ni te cuento.",
  "¡Recetas en vídeo! Míralas, no muerden."
];

const themePhrases = [
    "Para los que cocinan de noche... 🌙",
    "¡Modo oscuro activado! Que no se te queme nada.",
    "Para ver las recetas con otros ojos... ✨",
    "¡Que la luz te acompañe en la cocina!",
    "Modo diurno: para los que leen la receta con el sol."
]

export function ThemeToggle() {
  const [theme, setTheme] = useState<'light' | 'dark'>('light');
  const [mounted, setMounted] = useState(false);
  const [phrase, setPhrase] = useState('');

  useEffect(() => {
    const savedTheme = localStorage.getItem('theme') as 'light' | 'dark' | null;
    const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    
    const currentTheme = savedTheme || (systemPrefersDark ? 'dark' : 'light');
    setTheme(currentTheme);
    setPhrase(youtubePhrases[Math.floor(Math.random() * youtubePhrases.length)]);
    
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

    // Show a theme-related phrase temporarily
    setPhrase(themePhrases[Math.floor(Math.random() * themePhrases.length)]);
    
    // Revert back to a youtube phrase after a short delay
    setTimeout(() => {
        setPhrase(youtubePhrases[Math.floor(Math.random() * youtubePhrases.length)]);
    }, 2000); // 2 seconds
  };

  if (!mounted) {
    return <Skeleton className="h-10 w-48 rounded-full" />;
  }

  return (
    <div className="flex items-center gap-2">
       <span className="text-sm text-muted-foreground hidden sm:inline-block min-h-[20px] min-w-[250px] text-right pr-2">
            {phrase}
       </span>
       <Button variant="ghost" size="icon" asChild>
          <a href="https://www.youtube.com/@natirecetascaseras" target="_blank" rel="noopener noreferrer" aria-label="Canal de YouTube">
            <Youtube className="h-5 w-5" />
          </a>
       </Button>
       <Button variant="ghost" size="icon" onClick={toggleTheme} aria-label="Toggle theme">
        {theme === 'light' ? <Moon className="h-5 w-5" /> : <Sun className="h-5 w-5" />}
      </Button>
    </div>
  );
}
