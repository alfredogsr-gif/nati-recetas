
'use client';

import { useState, useEffect } from 'react';
import { Moon, Sun, Youtube } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import Link from 'next/link';

const youtubePhrases = [
  "¿Has visto ya la última receta en YouTube? 👀",
  "Mis recetas, pero en vídeo. ¡Dale al play! 🎬",
  "Spoiler: en YouTube me mancho más las manos. 😉",
  "Si una imagen vale más que mil palabras, un vídeo ya ni te cuento.",
  "¡Recetas en vídeo! Míralas, no muerden."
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
    const newTheme = theme === 'light' ? 'dark' : 'light';
    setTheme(newTheme);
    setPhrase(youtubePhrases[Math.floor(Math.random() * youtubePhrases.length)]);
  };

  if (!mounted) {
    return <Skeleton className="h-10 w-48 rounded-full" />;
  }

  return (
    <div className="flex items-center gap-2">
       <span className="text-sm text-muted-foreground hidden sm:inline-block">{phrase}</span>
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
