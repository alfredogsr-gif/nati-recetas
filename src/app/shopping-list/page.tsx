
'use client';

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ShoppingCart, Trash2 } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";

export default function ShoppingListPage() {
  const [shoppingList, setShoppingList] = useState<string[]>([]);
  const [checkedItems, setCheckedItems] = useState<Set<string>>(new Set());
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const storedList = localStorage.getItem('shoppingList');
    if (storedList) {
      setShoppingList(JSON.parse(storedList));
    }
  }, []);

  const handleClearList = () => {
    localStorage.removeItem('shoppingList');
    setShoppingList([]);
    setCheckedItems(new Set());
  };

  const handleToggleItem = (item: string) => {
    const newCheckedItems = new Set(checkedItems);
    if (newCheckedItems.has(item)) {
      newCheckedItems.delete(item);
    } else {
      newCheckedItems.add(item);
    }
    setCheckedItems(newCheckedItems);
  };

  if (!mounted) {
    return null; // or a loading skeleton
  }

  if (shoppingList.length === 0) {
    return (
      <div className="flex justify-center items-center h-full">
        <Card className="w-full max-w-md text-center shadow-lg rounded-2xl">
          <CardHeader>
            <div className="mx-auto bg-primary/10 p-4 rounded-full w-fit">
              <ShoppingCart className="w-12 h-12 text-primary" />
            </div>
            <CardTitle className="mt-4 text-2xl font-bold">🛒 Lista de la Compra</CardTitle>
            <CardDescription>
              Añade con un clic los ingredientes de tus recetas favoritas a tu lista para que no falte nada. ¡Nunca más olvides nada!
            </CardDescription>
          </CardHeader>
          <CardContent>
            <p className="mb-6 text-muted-foreground">
              Tu lista de la compra está vacía. Añade ingredientes desde las recetas que te gusten.
            </p>
            <Button asChild>
              <Link href="/">Buscar recetas</Link>
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="animate-fade-in-up">
       <Card className="w-full max-w-2xl mx-auto shadow-lg rounded-2xl">
        <CardHeader>
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-4">
              <div className="bg-primary/10 p-3 rounded-full">
                <ShoppingCart className="w-8 h-8 text-primary" />
              </div>
              <div>
                <CardTitle className="text-2xl font-bold">🛒 Tu Lista de la Compra</CardTitle>
                <CardDescription>Aquí tienes todo lo que necesitas.</CardDescription>
              </div>
            </div>
            <Button variant="ghost" size="icon" onClick={handleClearList}>
              <Trash2 className="h-5 w-5 text-muted-foreground" />
              <span className="sr-only">Vaciar lista</span>
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <ul className="space-y-4">
            {shoppingList.map((item, index) => {
              const isChecked = checkedItems.has(item);
              return (
                 <li key={index} className="flex items-center p-3 rounded-lg bg-muted/50">
                    <Checkbox 
                      id={`item-${index}`} 
                      className="mr-4 w-5 h-5"
                      checked={isChecked}
                      onCheckedChange={() => handleToggleItem(item)}
                    />
                    <Label 
                      htmlFor={`item-${index}`} 
                      className={cn(
                        "text-base leading-snug transition-all",
                        isChecked && "line-through text-muted-foreground"
                      )}
                    >
                      {item}
                    </Label>
                </li>
              );
            })}
          </ul>
        </CardContent>
      </Card>
    </div>
  );
}
