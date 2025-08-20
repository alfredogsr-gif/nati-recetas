
'use client';

import { ThemeToggle } from "./theme-toggle";
import Link from "next/link";
import { Youtube, Menu } from "lucide-react";
import { Button } from "./ui/button";
import Image from "next/image";
import { useEffect, useState } from "react";
import { useSidebar } from '@/hooks/use-sidebar';

const Logo = () => (
  <Image
    src="https://natirecetascaseras.wordpress.com/wp-content/uploads/2025/07/logo-estudio-de-diseno-circular-femenino-rosa-y-negro-2.png"
    alt="Nati Recetas Logo"
    width={32}
    height={32}
    className="rounded-full"
  />
);

const youtubePhrases = [
  "¿Has visto ya la última receta en YouTube? 👀",
  "Mis recetas, pero en vídeo. ¡Dale al play! 🎬",
  "Spoiler: en YouTube me mancho más las manos. 😉",
  "Si una imagen vale más que mil palabras, un vídeo ya ni te cuento.",
  "¡Recetas en vídeo! Míralas, no muerden."
];


export default function AppHeader() {
  const [youtubePhrase, setYoutubePhrase] = useState('');
  const { toggleSidebar } = useSidebar();

  useEffect(() => {
    setYoutubePhrase(youtubePhrases[Math.floor(Math.random() * youtubePhrases.length)]);
  }, []);

  return (
    <header className="sticky top-0 z-30 flex h-16 items-center justify-between gap-4 border-b bg-background/80 backdrop-blur-sm px-4 md:px-6">
      <div className="flex items-center gap-2">
          <Button variant="ghost" size="icon" className="md:hidden" onClick={toggleSidebar}>
            <Menu className="h-6 w-6" />
            <span className="sr-only">Abrir Menú</span>
          </Button>
          <Link href="/" className="flex items-center gap-2">
            <Logo />
            <span className="text-xl font-bold hidden md:inline-block">
              Nati Recetas 🍃
            </span>
          </Link>
      </div>
      
      <div className="flex-1 items-center justify-center gap-1 text-center px-2 hidden md:flex">
          <span className="relative flex h-3 w-3 mr-1 shrink-0">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-3 w-3 bg-red-500"></span>
          </span>
         <span className="text-xs text-muted-foreground truncate">
            {youtubePhrase}
         </span>
         <Button variant="ghost" size="icon" asChild className="shrink-0">
            <a href="https://www.youtube.com/@natirecetascaseras" target="_blank" rel="noopener noreferrer" aria-label="Canal de YouTube">
              <Youtube className="h-5 w-5 text-red-600" />
            </a>
         </Button>
      </div>

      <div className="flex items-center justify-end gap-2">
        <ThemeToggle />
      </div>
    </header>
  );
}
