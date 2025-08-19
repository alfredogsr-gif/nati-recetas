
'use client';

import { ThemeToggle } from "./theme-toggle";
import Link from "next/link";
import { Youtube } from "lucide-react";
import { Button } from "./ui/button";
import Image from "next/image";
import { useEffect, useState } from "react";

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

  useEffect(() => {
    setYoutubePhrase(youtubePhrases[Math.floor(Math.random() * youtubePhrases.length)]);
  }, []);

  return (
    <header className="sticky top-0 z-40 grid h-16 grid-cols-3 items-center gap-4 border-b bg-background/80 backdrop-blur-sm px-4 md:px-6">
      <div className="flex items-center gap-2">
          <Link href="/" className="flex items-center gap-2">
            <Logo />
            <span className="text-xl font-bold hidden sm:inline-block">
              Nati Recetas
            </span>
          </Link>
      </div>
      
      <div className="hidden md:flex items-center justify-center gap-2">
         <div className="relative mr-2">
            <div className="absolute top-1/2 -left-1.5 -translate-y-1/2 w-2 h-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-red-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-red-500"></span>
            </div>
          </div>
         <span className="text-sm text-muted-foreground text-center">
            {youtubePhrase}
         </span>
         <Button variant="ghost" size="icon" asChild>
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
