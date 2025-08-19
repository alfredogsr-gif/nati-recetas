
'use client';

import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible"
import {
  Sidebar,
  SidebarContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarFooter,
} from '@/components/ui/sidebar';
import { useIsMobile } from "@/hooks/use-mobile";
import { ChefHat, ChevronDown, Utensils, Salad, Cookie, Globe, Leaf, WheatOff, Soup, DollarSign, Home, LayoutGrid, Heart, ShoppingCart, Youtube, PlusCircle } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from "react";

const categories = [
    { name: "Rápidas", href: "/categories/rapidas", icon: <Utensils className="h-4 w-4" /> },
    { name: "Saludables", href: "/categories/saludables", icon: <Salad className="h-4 w-4" /> },
    { name: "Postres", href: "/categories/postres", icon: <Cookie className="h-4 w-4" /> },
    { name: "Internacionales", href: "/categories/internacionales", icon: <Globe className="h-4 w-4" /> },
    { name: "Veganas", href: "/categories/veganas", icon: <Leaf className="h-4 w-4" /> },
    { name: "Sin Gluten", href: "/categories/sin-gluten", icon: <WheatOff className="h-4 w-4" /> },
    { name: "Tradicionales", href: "/categories/tradicionales", icon: <Soup className="h-4 w-4" /> },
    { name: "Económicas", href: "/categories/economicas", icon: <DollarSign className="h-4 w-4" /> },
];

export default function AppSidebar() {
  const pathname = usePathname();
  const isMobile = useIsMobile();
  const [categoriesOpen, setCategoriesOpen] = useState(true);

  const isActive = (path: string) => pathname === path;
  const isCategoryActive = () => pathname.startsWith('/categories');

  return (
    <Sidebar collapsible="icon" variant="sidebar">
      <SidebarHeader className="p-4">
        <Link href="/" className="flex items-center gap-2">
          <ChefHat className="w-8 h-8 text-primary" />
          <span className="text-xl font-bold font-headline group-data-[collapsible=icon]:hidden">
            Recetas Mágicas
          </span>
        </Link>
      </SidebarHeader>
      <SidebarContent className="p-2">
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton asChild isActive={isActive('/')}>
              <Link href="/">
                <Home />
                <span>Inicio</span>
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
          <SidebarMenuItem>
            <Collapsible open={categoriesOpen} onOpenChange={setCategoriesOpen}>
              <CollapsibleTrigger asChild>
                <SidebarMenuButton isActive={isCategoryActive()} className="justify-between">
                    <div className="flex items-center gap-2">
                        <LayoutGrid />
                        <span>Categorías</span>
                    </div>
                  <ChevronDown className={`h-4 w-4 transition-transform ${categoriesOpen ? 'rotate-180' : ''}`} />
                </SidebarMenuButton>
              </CollapsibleTrigger>
              <CollapsibleContent className="pl-8 py-1 space-y-1 group-data-[collapsible=icon]:hidden">
                {categories.map((category) => (
                  <SidebarMenuButton key={category.name} asChild isActive={isActive(category.href)} size="sm" variant="ghost">
                    <Link href={category.href}>
                        {category.icon}
                        <span>{category.name}</span>
                    </Link>
                  </SidebarMenuButton>
                ))}
              </CollapsibleContent>
            </Collapsible>
          </SidebarMenuItem>
          <SidebarMenuItem>
            <SidebarMenuButton asChild isActive={isActive('/favorites')}>
              <Link href="/favorites">
                <Heart />
                <span>Favoritos</span>
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
          <SidebarMenuItem>
            <SidebarMenuButton asChild isActive={isActive('/shopping-list')}>
                <Link href="/shopping-list">
                    <ShoppingCart />
                    <span>Lista de la compra</span>
                </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarContent>
      <SidebarFooter className="p-2">
         <SidebarMenu>
            <SidebarMenuItem>
                <SidebarMenuButton asChild>
                    <a href="https://youtube.com" target="_blank" rel="noopener noreferrer">
                        <Youtube />
                        <span>Canal de YouTube</span>
                    </a>
                </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
                <SidebarMenuButton asChild isActive={isActive('/add-recipe')}>
                    <Link href="/add-recipe">
                        <PlusCircle />
                        <span>Añadir receta</span>
                    </Link>
                </SidebarMenuButton>
            </SidebarMenuItem>
         </SidebarMenu>
      </SidebarFooter>
    </Sidebar>
  );
}
