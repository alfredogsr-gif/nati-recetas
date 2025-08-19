
'use client';

import { ThemeToggle } from "./theme-toggle";
import Link from "next/link";
import { Youtube } from "lucide-react";
import { Button } from "./ui/button";
import Image from "next/image";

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
    <header className="sticky top-0 z-40 flex h-16 items-center gap-4 border-b bg-background/80 backdrop-blur-sm px-4 md:px-6">
      <Link href="/" className="flex items-center gap-2">
        <Logo />
        <span className="text-xl font-bold">
          Nati Recetas
        </span>
      </Link>
      
      <div className="w-full flex justify-end items-center gap-2">
        <Button variant="ghost" size="icon" asChild>
          <a href="https://youtube.com" target="_blank" rel="noopener noreferrer" aria-label="Canal de YouTube">
            <Youtube className="h-5 w-5" />
          </a>
        </Button>
        <ThemeToggle />
      </div>
    </header>
  );
}
