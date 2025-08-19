
'use client';

import { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Sparkles, ChefHat, Plus, X, Loader2 } from "lucide-react";
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';

export default function MagicBoxPage() {
  const [ingredients, setIngredients] = useState<string[]>(['Pollo', 'Tomates', 'Queso']);
  const [newIngredient, setNewIngredient] = useState('');
  const [loading, setLoading] = useState(false);
  const [suggestions, setSuggestions] = useState<any[]>([]);
  const [error, setError] = useState<string | null>(null);

  const handleAddIngredient = () => {
    if (newIngredient && !ingredients.includes(newIngredient)) {
      setIngredients([...ingredients, newIngredient]);
      setNewIngredient('');
    }
  };

  const handleRemoveIngredient = (ingredientToRemove: string) => {
    setIngredients(ingredients.filter(ingredient => ingredient !== ingredientToRemove));
  };
  
  const handleGenerate = async () => {
    // Placeholder for AI generation logic
    setLoading(true);
    setError(null);
    setSuggestions([]);
    
    // Simulate API call
    setTimeout(() => {
        setLoading(false);
        // On success:
        // setSuggestions(result); 
        // On error:
        setError("Esto es una simulación. ¡Pronto estará lista la magia de verdad!");
    }, 1500);
  };

  return (
    <div className="animate-fade-in-up">
      <Card className="w-full max-w-2xl mx-auto shadow-lg rounded-2xl">
        <CardHeader className="text-center">
          <div className="mx-auto bg-primary/10 p-4 rounded-full w-fit mb-4">
            <Sparkles className="w-12 h-12 text-primary" />
          </div>
          <CardTitle className="text-3xl font-bold">La Caja Mágica de Nati</CardTitle>
          <CardDescription className="text-lg text-muted-foreground px-4">
            ¿Nevera medio vacía e inspiración a cero? ¡No hay problema! Dime qué tienes y te monto un recetón.
          </CardDescription>
        </CardHeader>
        <CardContent className="p-6 space-y-6">
          <div className="p-6 rounded-2xl border bg-background">
            <h3 className="text-lg font-semibold mb-4">Tus Ingredientes</h3>
            <div className="flex gap-2 mb-4">
              <Input
                value={newIngredient}
                onChange={(e) => setNewIngredient(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleAddIngredient()}
                placeholder="Ej: Huevos, patatas, cebolla..."
                className="text-base"
              />
              <Button onClick={handleAddIngredient} disabled={!newIngredient}>
                <Plus className="h-4 w-4 mr-2" /> Añadir
              </Button>
            </div>
            <div className="flex flex-wrap gap-2">
              {ingredients.map((ingredient) => (
                <Badge key={ingredient} variant="secondary" className="text-base py-1 pl-3 pr-2">
                  {ingredient}
                  <button onClick={() => handleRemoveIngredient(ingredient)} className="ml-2 rounded-full hover:bg-muted-foreground/20 p-0.5">
                    <X className="h-3 w-3" />
                  </button>
                </Badge>
              ))}
            </div>
          </div>
          
          <div className="flex justify-center">
            <Button onClick={handleGenerate} disabled={ingredients.length < 2 || loading} size="lg" className="text-lg font-bold">
              {loading ? (
                <>
                  <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                  Pensando...
                </>
              ) : (
                <>
                  <ChefHat className="mr-2 h-5 w-5" />
                  ¡Sorpréndeme, Nati!
                </>
              )}
            </Button>
          </div>
          
          {(loading || error || suggestions.length > 0) && <Separator className="my-6" />}

          {error && (
             <div className="text-center p-4 bg-destructive/10 rounded-lg">
                <p className="text-destructive font-semibold">{error}</p>
             </div>
          )}

          {/* Results will be displayed here */}

        </CardContent>
      </Card>
    </div>
  );
}
