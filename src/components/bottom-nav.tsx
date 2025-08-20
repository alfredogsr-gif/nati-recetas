
'use client';

import { Heart, Home, Soup, Sparkles, BookHeart, Store, ShoppingCart, Menu } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"
import { Button } from "./ui/button";
import Image from "next/image";


const RouletteIcon = () => (
    <div 
      className="w-6 h-6 rounded-full flex items-center justify-center"
      style={{
        padding: '2px',
        background: 'conic-gradient(from 180deg at 50% 50%, #ffadad, #ffd6a5, #fdffb6, #caffbf, #9bf6ff, #a0c4ff, #bdb2ff, #ffc6ff, #ffadad)',
      }}
    >
        <Image 
            src="https://natirecetascaseras.wordpress.com/wp-content/uploads/2025/07/logo-estudio-de-diseno-circular-femenino-rosa-y-negro-2.png" 
            alt="Ruleta"
            width={20}
            height={20}
            className="rounded-full bg-background"
        />
    </div>
);

const mainNavItems = [
  { href: "/", label: "Inicio", icon: Home },
  { href: "/categories", label: "Categorías", icon: Soup },
  { href: "/roulette", label: "Ruleta", icon: RouletteIcon },
];

const myKitchenNavItems = [
  { href: "/favorites", label: "Favoritos", icon: Heart },
  { href: "/shopping-list", label: "Lista Compra", icon: ShoppingCart },
  { href: "/my-books", label: "Mis Libros", icon: BookHeart },
];

const storeNavItems = [
    { href: "/ebooks", label: "Tienda", icon: Store },
    { href: "/magic-box", label: "Caja Mágica", icon: Sparkles },
]

export function BottomNav() {
  const pathname = usePathname();

  return (
    <nav className="fixed bottom-0 left-0 right-0 h-16 bg-background border-t z-50 md:hidden">
      <div className="grid h-full grid-cols-4">
        {mainNavItems.map(({ href, label, icon: Icon }) => {
          const isActive = pathname === href;
          return (
            <Link
              key={label}
              href={href}
              className={cn(
                "flex flex-col items-center justify-center gap-1 text-xs font-medium transition-colors",
                isActive
                  ? "text-primary"
                  : "text-muted-foreground hover:text-foreground"
              )}
            >
              <Icon/>
              <span>{label}</span>
            </Link>
          );
        })}
        <Sheet>
          <SheetTrigger asChild>
            <Button variant="ghost" className="flex flex-col items-center justify-center gap-1 text-xs font-medium h-full text-muted-foreground hover:text-foreground">
                <Menu className="h-6 w-6" />
                <span>Más</span>
            </Button>
          </SheetTrigger>
          <SheetContent side="bottom" className="rounded-t-2xl">
            <SheetHeader className="text-left mb-4">
              <SheetTitle>Menú</SheetTitle>
              <SheetDescription>
                Explora todas las secciones de la app.
              </SheetDescription>
            </SheetHeader>
            <div className="grid grid-cols-3 gap-4">
                 {[...myKitchenNavItems, ...storeNavItems].map(({ href, label, icon: Icon }) => {
                    const isActive = pathname === href || (href !== "/" && pathname.startsWith(href));
                    return (
                        <Link
                            key={label}
                            href={href}
                            className={cn(
                                "flex flex-col items-center justify-center gap-2 p-4 rounded-lg",
                                isActive ? "bg-primary/10 text-primary" : "bg-muted"
                            )}
                        >
                            {typeof Icon === 'string' ? <span className="h-6 w-6 text-2xl">{Icon}</span> : <Icon className="h-6 w-6" />}
                            <span className="text-xs text-center font-semibold">{label}</span>
                        </Link>
                    )
                 })}
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </nav>
  );
}
