
'use client';

import { usePathname } from "next/navigation";
import Link from "next/link";
import { Home, Soup, Sparkles, Store, BookHeart, Heart, ShoppingCart, PanelLeft, PanelRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "./ui/button";
import { useSidebar } from "@/hooks/use-sidebar";
import Image from "next/image";

const RouletteIcon = () => (
    <div 
      className="w-6 h-6 rounded-full flex items-center justify-center shrink-0"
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
  { href: "/magic-box", label: "Caja Mágica", icon: Sparkles },
  { href: "/roulette", label: "Ruleta", icon: RouletteIcon },
];

const myKitchenNavItems = [
  { href: "/favorites", label: "Favoritos", icon: Heart },
  { href: "/shopping-list", label: "Lista de la Compra", icon: ShoppingCart },
  { href: "/my-books", label: "Mis Libros", icon: BookHeart },
  { href: "/add-recipe", label: "Añadir Receta", icon: "➕" },
];

const storeNavItems = [
    { href: "/ebooks", label: "Tienda de E-books", icon: Store },
]

export function DesktopSidebar() {
    const { isSidebarOpen, toggleSidebar } = useSidebar();

    return (
        <aside className={cn(
            "hidden md:flex flex-col border-r bg-background transition-all duration-300 ease-in-out",
            isSidebarOpen ? "w-64" : "w-20"
        )}>
            <div className="flex items-center h-16 border-b px-4 shrink-0">
                <Link href="/" className="flex items-center gap-2">
                     <Image
                        src="https://natirecetascaseras.wordpress.com/wp-content/uploads/2025/07/logo-estudio-de-diseno-circular-femenino-rosa-y-negro-2.png"
                        alt="Nati Recetas Logo"
                        width={32}
                        height={32}
                        className="rounded-full"
                    />
                    <span className={cn("font-bold transition-opacity", isSidebarOpen ? "opacity-100" : "opacity-0")}>
                        Nati Recetas 🍃
                    </span>
                </Link>
            </div>
            <div className="flex-1 overflow-y-auto">
                <nav className="flex flex-col p-4 space-y-4">
                    <SidebarNavGroup items={mainNavItems} title="Menú" isSidebarOpen={isSidebarOpen} />
                    <SidebarNavGroup items={myKitchenNavItems} title="Mi Cocina" isSidebarOpen={isSidebarOpen} />
                    <SidebarNavGroup items={storeNavItems} title="Tienda" isSidebarOpen={isSidebarOpen} />
                </nav>
            </div>
            <div className="p-4 border-t mt-auto">
                <Button variant="ghost" onClick={toggleSidebar} className="w-full justify-start">
                    {isSidebarOpen ? <PanelLeft className="h-5 w-5 mr-2" /> : <PanelRight className="h-5 w-5" />}
                    <span className={cn(isSidebarOpen ? "opacity-100" : "opacity-0")}>Cerrar menú</span>
                </Button>
            </div>
        </aside>
    )
}

function SidebarNavGroup({ items, title, isSidebarOpen }: { items: any[], title: string, isSidebarOpen: boolean}) {
  const pathname = usePathname();

  return (
    <div>
        <h3 className={cn(
            "text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2 px-2 transition-all",
            isSidebarOpen ? "opacity-100" : "opacity-0 h-0"
        )}>{title}</h3>
        <div className="space-y-1">
            {items.map(({ href, label, icon: Icon }) => {
                const isActive = pathname === href || (href !== "/" && pathname.startsWith(href));
                return (
                    <Link
                        key={label}
                        href={href}
                        title={label}
                        className={cn(
                            "flex items-center p-2 rounded-lg text-base font-medium transition-colors",
                            isActive
                            ? "bg-primary/10 text-primary"
                            : "text-muted-foreground hover:bg-muted hover:text-foreground",
                            !isSidebarOpen && "justify-center"
                        )}
                    >
                         {typeof Icon === 'string' ? 
                            <span className="h-6 w-6 text-xl flex items-center justify-center">{Icon}</span> : 
                            <Icon />
                        }
                        <span className={cn("ml-3 transition-opacity", isSidebarOpen ? "opacity-100" : "opacity-0")}>{label}</span>
                    </Link>
                );
            })}
        </div>
    </div>
  )
}
