
'use client';

import { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Sparkles, ChefHat, Plus, X, Loader2, Lightbulb, ShoppingCart } from "lucide-react";
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { getMagicBoxSuggestions, MagicBoxOutput } from '@/ai/flows/magic-box-flow';
import type { ShoppingListItem } from '@/lib/shopping';
import { useToast } from '@/hooks/use-toast';
import Link from 'next/link';
import { RecipeCard } from '@/components/recipe-card';
import { allRecipes } from '@/lib/recipes';

export default function MagicBoxPage() {
  const [ingredients, setIngredients] = useState<string[]>(['Pollo', 'Tomates', 'Queso']);
  const [newIngredient, setNewIngredient] = useState('');
  const [loading, setLoading] = useState(false);
  const [suggestions, setSuggestions] = useState<MagicBoxOutput | null>(null);
  const [error, setError] = useState<string | null>(null);
  const { toast } = useToast();

  const handleAddIngredient = () => {
    if (newIngredient && !ingredients.includes(newIngredient)) {
      setIngredients([...ingredients, newIngredient.trim()]);
      setNewIngredient('');
    }
  };

  const handleRemoveIngredient = (ingredientToRemove: string) => {
    setIngredients(ingredients.filter(ingredient => ingredient !== ingredientToRemove));
  };
  
  const handleGenerate = async () => {
    setLoading(true);
    setError(null);
    setSuggestions(null);
    try {
        const result = await getMagicBoxSuggestions({ ingredients });
        setSuggestions(result);
    } catch (e) {
        console.error(e);
        setError("¡Uy! Parece que la magia se ha tomado un descanso. Inténtalo de nuevo.");
    } finally {
        setLoading(false);
    }
  };

  const handleAddToShoppingList = (recipeTitle: string, missingIngredients: string[]) => {
    if (missingIngredients.length === 0) return;

    let currentList: Record<string, ShoppingListItem> = {};
    try {
        const storedList = localStorage.getItem('shoppingList');
        if (storedList) currentList = JSON.parse(storedList);
    } catch (e) {
        console.error("Could not parse shopping list from localStorage", e);
        currentList = {};
    }

    const recipeId = `magic-box-${recipeTitle.replace(/\s+/g, '-').toLowerCase()}`;

    const existingIngredients = currentList[recipeId]?.ingredients || [];
    const newIngredients = new Set([...existingIngredients, ...missingIngredients]);
    currentList[recipeId] = {
        recipeId: recipeId,
        recipeTitle: `Sugerencia: ${recipeTitle}`,
        ingredients: Array.from(newIngredients),
    };
    
    localStorage.setItem('shoppingList', JSON.stringify(currentList));
    
    toast({
      title: "¡Añadido!",
      description: `${missingIngredients.length} ingrediente(s) añadido(s) a tu lista.`,
    });
  };

  return (
    <div className="animate-fade-in-up">
      <Card className="w-full max-w-3xl mx-auto shadow-lg rounded-2xl">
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
                  Cocinando ideas...
                </>
              ) : (
                <>
                  <ChefHat className="mr-2 h-5 w-5" />
                  ¡Sorpréndeme, Nati!
                </>
              )}
            </Button>
          </div>
          
          {(loading || error || suggestions) && <Separator className="my-6" />}

          {error && (
             <div className="text-center p-4 bg-destructive/10 rounded-lg">
                <p className="text-destructive font-semibold">{error}</p>
             </div>
          )}

          {suggestions && (
            <div className="space-y-8">
                <div className="text-center">
                    <h2 className="text-2xl font-bold">¡Aquí tienes tus ideas mágicas!</h2>
                    <p className="text-muted-foreground">He preparado estas sugerencias con los ingredientes que me has dado.</p>
                </div>
                {suggestions.recipeIdeas.map((idea, index) => {
                    const similarRecipe = allRecipes.find(r => r.id === idea.similarRecipeId);
                    return (
                        <Card key={index} className="shadow-md rounded-xl overflow-hidden">
                            {similarRecipe ? (
                                <Link href={similarRecipe.href}>
                                    <div className="h-48 w-full overflow-hidden">
                                        <img src={similarRecipe.image} alt={idea.title} className="w-full h-full object-cover" />
                                    </div>
                                </Link>
                            ) : (
                                <div className="h-48 w-full bg-muted flex items-center justify-center">
                                    <ChefHat className="w-16 h-16 text-muted-foreground/30" />
                                </div>
                            )}
                            <CardHeader>
                                <CardTitle>{idea.title}</CardTitle>
                                <CardDescription>{idea.description}</CardDescription>
                            </CardHeader>
                            <CardContent>
                                {idea.missingIngredients.length > 0 && (
                                    <div className="p-4 rounded-lg bg-secondary/30">
                                        <h4 className="font-semibold flex items-center mb-2"><Lightbulb className="w-4 h-4 mr-2 text-primary" />Podrías necesitar:</h4>
                                        <ul className="list-disc list-inside text-sm text-muted-foreground">
                                            {idea.missingIngredients.map((item, i) => (
                                                <li key={i}>{item}</li>
                                            ))}
                                        </ul>
                                    </div>
                                )}
                            </CardContent>
                            <CardFooter className="bg-muted/50 p-4 flex justify-end">
                                {idea.missingIngredients.length > 0 ? (
                                    <Button onClick={() => handleAddToShoppingList(idea.title, idea.missingIngredients)}>
                                        <ShoppingCart className="w-4 h-4 mr-2" />
                                        Añadir a la lista
                                    </Button>
                                ) : (
                                   similarRecipe && <Button asChild><Link href={similarRecipe.href}>Ver receta parecida</Link></Button>
                                )}
                            </CardFooter>
                        </Card>
                    );
                })}
            </div>
          )}

        </CardContent>
      </Card>
    </div>
  );
}
