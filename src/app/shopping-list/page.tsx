
'use client';

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ShoppingCart, Trash2, X } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";
import type { ShoppingListItem } from "@/lib/shopping";
import { Separator } from "@/components/ui/separator";

const shoppingQuotes = [
    "La lista es tu mapa del tesoro. ¡Al abordaje del súper!",
    "Que no se te olvide el capricho. Te lo mereces. 😉",
    "Prohibido volver sin chocolate. Es una orden de la chef.",
    "Recuerda: el carrito tiene un aguante, tu cartera no tanto. ¡Ojo!",
    "Ve directa al grano... pero no te saltes el pasillo de los postres.",
    "Comprar con hambre es un deporte de riesgo. ¡Tú verás!",
];

export default function ShoppingListPage() {
  const [shoppingList, setShoppingList] = useState<Record<string, ShoppingListItem>>({});
  const [checkedItems, setCheckedItems] = useState<Record<string, Set<string>>>({});
  const [mounted, setMounted] = useState(false);
  const [randomQuote, setRandomQuote] = useState('');

  useEffect(() => {
    setMounted(true);
    const storedList = localStorage.getItem('shoppingList');
    if (storedList) {
        try {
            const parsedList = JSON.parse(storedList);
            if (typeof parsedList === 'object' && parsedList !== null && !Array.isArray(parsedList)) {
                setShoppingList(parsedList);
            } else {
                // Clear old, invalid data
                localStorage.removeItem('shoppingList');
            }
        } catch (e) {
            console.error("Failed to parse shopping list, clearing.", e);
            localStorage.removeItem('shoppingList');
        }
    }
    
    const storedChecked = localStorage.getItem('shoppingListChecked');
    if (storedChecked) {
      try {
        const parsed = JSON.parse(storedChecked);
        // Revive Sets from arrays
        Object.keys(parsed).forEach(key => {
            if (Array.isArray(parsed[key])) {
                parsed[key] = new Set(parsed[key]);
            } else {
                // Ensure it's a Set, even if data is corrupt
                delete parsed[key]; 
            }
        });
        setCheckedItems(parsed);
      } catch (e) {
        console.error("Failed to parse checked items, clearing.", e);
        localStorage.removeItem('shoppingListChecked');
      }
    }

    setRandomQuote(shoppingQuotes[Math.floor(Math.random() * shoppingQuotes.length)]);
  }, []);

  const saveCheckedItems = (newCheckedState: Record<string, Set<string>>) => {
      const serializable: Record<string, string[]> = {};
      Object.keys(newCheckedState).forEach(key => {
        serializable[key] = Array.from(newCheckedState[key]);
      });
      localStorage.setItem('shoppingListChecked', JSON.stringify(serializable));
  }

  const handleClearList = () => {
    localStorage.removeItem('shoppingList');
    localStorage.removeItem('shoppingListChecked');
    setShoppingList({});
    setCheckedItems({});
  };

  const handleClearRecipe = (recipeId: string) => {
    const newList = { ...shoppingList };
    delete newList[recipeId];
    setShoppingList(newList);
    localStorage.setItem('shoppingList', JSON.stringify(newList));

    const newChecked = { ...checkedItems };
    delete newChecked[recipeId];
    setCheckedItems(newChecked);
    saveCheckedItems(newChecked);
  }

  const handleToggleItem = (recipeId: string, item: string) => {
    const newCheckedItems = { ...checkedItems };
    const recipeCheckedItems = new Set(newCheckedItems[recipeId] || []);

    if (recipeCheckedItems.has(item)) {
      recipeCheckedItems.delete(item);
    } else {
      recipeCheckedItems.add(item);
    }
    
    newCheckedItems[recipeId] = recipeCheckedItems;
    setCheckedItems(newCheckedItems);
    saveCheckedItems(newCheckedItems);
  };
  
  if (!mounted) {
    return null; // or a loading skeleton
  }

  const listItems = Object.values(shoppingList);

  if (listItems.length === 0) {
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
          <div className="flex justify-between items-start">
            <div className="flex items-center gap-4">
              <div className="bg-primary/10 p-3 rounded-full">
                <ShoppingCart className="w-8 h-8 text-primary" />
              </div>
              <div>
                <CardTitle className="text-2xl font-bold">🛒 Tu Lista de la Compra</CardTitle>
                <CardDescription>Aquí tienes todo lo que necesitas.</CardDescription>
              </div>
            </div>
            <Button variant="outline" size="sm" onClick={handleClearList}>
              <Trash2 className="h-4 w-4 mr-2" />
              Vaciar
            </Button>
          </div>
          {randomQuote && (
            <>
                <Separator className="my-4" />
                <div className="text-center pt-2">
                    <p className="text-sm text-muted-foreground italic">"{randomQuote}"</p>
                    <p className="text-primary text-lg" style={{ fontFamily: "'Dancing Script', cursive" }}>🍃</p>
                </div>
            </>
          )}
        </CardHeader>
        <CardContent className="pt-0 space-y-6">
            {listItems.map((recipeItem) => (
                <div key={recipeItem.recipeId} className="p-4 border rounded-xl bg-muted/30">
                    <div className="flex justify-between items-center mb-4">
                        <h3 className="font-bold text-lg text-primary">{recipeItem.recipeTitle}</h3>
                        <Button variant="ghost" size="icon" className="h-7 w-7" onClick={() => handleClearRecipe(recipeItem.recipeId)}>
                            <X className="h-4 w-4 text-muted-foreground" />
                            <span className="sr-only">Eliminar receta</span>
                        </Button>
                    </div>
                    <ul className="space-y-3">
                        {recipeItem.ingredients.map((item, index) => {
                        const isChecked = checkedItems[recipeItem.recipeId]?.has(item) || false;
                        return (
                            <li key={index} className="flex items-center p-2 rounded-lg bg-background">
                                <Checkbox 
                                id={`${recipeItem.recipeId}-${index}`} 
                                className="mr-4 w-5 h-5"
                                checked={isChecked}
                                onCheckedChange={() => handleToggleItem(recipeItem.recipeId, item)}
                                />
                                <Label 
                                htmlFor={`${recipeItem.recipeId}-${index}`} 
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
                </div>
            ))}
        </CardContent>
      </Card>
    </div>
  );
}
