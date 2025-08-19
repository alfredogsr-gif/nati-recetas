
'use client';

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { DropdownMenu, DropdownMenuContent, DropdownMenuGroup, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { ChefHat, LogOut, Settings, User, Moon, Sun, Youtube } from "lucide-react";
import { ThemeToggle } from "./theme-toggle";
import Link from "next/link";

export default function AppHeader() {
  return (
    <header className="sticky top-0 z-40 flex h-16 items-center gap-4 border-b bg-background/80 backdrop-blur-sm px-4 md:px-6">
      <Link href="/" className="flex items-center gap-2">
        <ChefHat className="w-7 h-7 text-primary" />
        <span className="text-lg font-bold font-headline">
          Recetas Mágicas
        </span>
      </Link>
      
      <div className="w-full flex justify-end items-center gap-2">
        <Button variant="ghost" size="icon" asChild>
          <a href="https://youtube.com" target="_blank" rel="noopener noreferrer" aria-label="Canal de YouTube">
            <Youtube className="h-5 w-5" />
          </a>
        </Button>
        <ThemeToggle />
        {/* Profile Dropdown will be implemented later */}
      </div>
    </header>
  );
}
