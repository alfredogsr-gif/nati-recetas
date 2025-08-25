
'use client';

import { usePathname } from "next/navigation";
import Link from "next/link";
import { Home, Soup, Sparkles, Store, BookHeart, Heart, ShoppingCart, PanelLeft, PanelRight, PartyPopper } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "./ui/button";
import { useSidebar } from "@/hooks/use-sidebar";
import Image from "next/image";
import { RouletteIcon } from "./roulette-icon";

const mainNavItems = [
  { href: "/", label: "Inicio", icon: Home },
  { href: "/categories", label: "Categorías", icon: Soup },
  { href: "/appetizers", label: "Aperitivos", icon: PartyPopper },
  { href: "/magic-box", label: "Caja Mágica", icon: Sparkles },
  { href: "/roulette", label: "Ruleta", icon: () => <RouletteIcon size="sm" /> },
];

const myKitchenNavItems = [
  { href: "/favorites", label: "Favoritos", icon: Heart },
  { href: "/shopping-list", label: "Lista de la Compra", icon: ShoppingCart },
  { href: "/my-books", label: "Mis Libros", icon: BookHeart },
];

const storeNavItems = [
    { href: "/ebooks", label: "Tienda de E-books", icon: Store },
]

export function DesktopSidebar() {
    const { isSidebarOpen, toggleSidebar } = useSidebar();
    const pathname = usePathname();

    return (
        <aside className={cn(
            "hidden md:flex flex-col border-r bg-background transition-all duration-300 ease-in-out",
            isSidebarOpen ? "w-64" : "w-20"
        )}>
            <div className={cn(
                "flex items-center h-16 border-b px-4 shrink-0",
                 isSidebarOpen ? "justify-between" : "justify-center"
                )}>
                <Link href="/" className={cn("flex items-center gap-2", !isSidebarOpen && "hidden")}>
                     <Image
                        src="https://natirecetascaseras.wordpress.com/wp-content/uploads/2025/07/logo-estudio-de-diseno-circular-femenino-rosa-y-negro-2.png"
                        alt="Nati Recetas Logo"
                        width={32}
                        height={32}
                        className="rounded-full"
                    />
                    <span className={cn("font-bold transition-opacity", isSidebarOpen ? "opacity-100" : "opacity-0")}>
                        Nati Recetas Caseras
                    </span>
                </Link>
                <Button variant="ghost" size="icon" onClick={toggleSidebar} className="shrink-0">
                    {isSidebarOpen ? <PanelLeft className="h-5 w-5" /> : <PanelRight className="h-5 w-5" />}
                    <span className="sr-only">Toggle Sidebar</span>
                </Button>
            </div>
            <div className="flex-1 overflow-y-auto">
                <nav className="flex flex-col p-4 space-y-4">
                    <SidebarNavGroup items={mainNavItems} title="Menú" isSidebarOpen={isSidebarOpen} pathname={pathname} />
                    <SidebarNavGroup items={myKitchenNavItems} title="Mi Cocina" isSidebarOpen={isSidebarOpen} pathname={pathname}/>
                    <SidebarNavGroup items={storeNavItems} title="Tienda y Más" isSidebarOpen={isSidebarOpen} pathname={pathname}/>
                </nav>
            </div>
        </aside>
    )
}

function SidebarNavGroup({ items, title, isSidebarOpen, pathname }: { items: any[], title: string, isSidebarOpen: boolean, pathname: string}) {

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
                         <Icon className="h-6 w-6 shrink-0"/>
                        <span className={cn("ml-3 transition-opacity", isSidebarOpen ? "opacity-100" : "opacity-0")}>{label}</span>
                    </Link>
                );
            })}
        </div>
    </div>
  )
}
