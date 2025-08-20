
'use client';

import { Heart, Home, Soup, Sparkles, BookHeart, Store, ShoppingCart, Menu, Dices, Youtube } from "lucide-react";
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


const mainNavItems = [
  { href: "/", label: "Inicio", icon: Home },
  { href: "/categories", label: "Categorías", icon: Soup },
  { href: "/roulette", label: "Ruleta", icon: Dices },
  { href: "https://www.youtube.com/@natirecetascaseras", label: "YouTube", icon: Youtube },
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
      <div className="grid h-full grid-cols-5">
        {mainNavItems.map(({ href, label, icon: Icon }) => {
          const isActive = pathname === href;
          const isExternal = href.startsWith('http');
          const Component = isExternal ? 'a' : Link;

          return (
            <Component
              key={label}
              href={href}
              {...(isExternal ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
              className={cn(
                "flex flex-col items-center justify-center gap-1 text-xs font-medium transition-colors",
                isActive
                  ? "text-primary"
                  : "text-muted-foreground hover:text-foreground",
                label === 'YouTube' && 'text-red-600'
              )}
            >
              <Icon className="h-6 w-6" />
              <span>{label}</span>
            </Component>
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
