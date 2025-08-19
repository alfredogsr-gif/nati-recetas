
'use client';

import { ThemeToggle } from "./theme-toggle";
import Link from "next/link";
import { Youtube } from "lucide-react";
import { Button } from "./ui/button";

const Logo = () => (
  <svg className="w-8 h-8 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19.428 15.428a2 2 0 00-2.828-2.828l-5.656 5.656a2 2 0 102.828 2.828l5.656-5.656z"></path>
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 11H8m4 0h-2"></path>
  </svg>
)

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
