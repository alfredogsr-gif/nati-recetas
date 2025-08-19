
'use client';

import { ThemeToggle } from "./theme-toggle";
import Link from "next/link";
import { Youtube } from "lucide-react";
import { Button } from "./ui/button";
import Image from "next/image";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "./ui/tooltip";

const Logo = () => (
  <Image
    src="https://natirecetascaseras.wordpress.com/wp-content/uploads/2025/07/logo-estudio-de-diseno-circular-femenino-rosa-y-negro-2.png"
    alt="Nati Recetas Logo"
    width={32}
    height={32}
    className="rounded-full"
  />
);

export default function AppHeader() {
  return (
    <header className="sticky top-0 z-40 flex h-16 items-center justify-between gap-4 border-b bg-background/80 backdrop-blur-sm px-4 md:px-6">
      <Link href="/" className="flex items-center gap-2">
        <Logo />
        <span className="text-xl font-bold">
          Nati Recetas
        </span>
      </Link>
      
      <div className="flex items-center gap-2">
         <TooltipProvider>
            <Tooltip>
                <TooltipTrigger asChild>
                    <Button variant="ghost" size="icon" asChild>
                      <a href="https://www.youtube.com/@natirecetascaseras" target="_blank" rel="noopener noreferrer" aria-label="Canal de YouTube">
                        <Youtube className="h-5 w-5" />
                      </a>
                    </Button>
                </TooltipTrigger>
                <TooltipContent>
                    <p>¡Recetas en vídeo! Míralas, no muerden 😉</p>
                </TooltipContent>
            </Tooltip>
        </TooltipProvider>
        <ThemeToggle />
      </div>
    </header>
  );
}
