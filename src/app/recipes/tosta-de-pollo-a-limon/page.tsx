
'use client';

import Image from 'next/image';
import Link from 'next/link';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { Badge } from '@/components/ui/badge';
import { ChefHat, Flame, Heart, Clock, Award, Sparkles, Wand2, Lightbulb, Users, UtensilsCrossed, CheckSquare, ShoppingCart, Tag, Printer, Share2, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useState, useEffect } from 'react';
import { getRecipeSuggestions, RecipeSuggestionsInput, RecipeSuggestionsOutput } from '@/ai/flows/recipe-suggestions-flow';
import { Skeleton } from '@/components/ui/skeleton';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';
import { cn } from '@/lib/utils';
import { RecipeCard } from '@/components/recipe-card';
import { NatiSignature } from '@/components/nati-signature';
import type { Recipe } from '@/lib/recipes';
import type { ShoppingListItem } from '@/lib/shopping';


const recipe = {
  id: 'tosta-de-pollo-a-limon',
  title: "Tosta de pollo a limón con aglio e limonesina salvaje y rúcula rebelde",
  quote: "“La tosta que te salva la cena con sabor, garra y un puntito ácido que despierta.” 🍋🔥",
  description: "Hoy te traigo una tosta de pollo a limón con aglio e limonesina salvaje y rúcula rebelde, una receta tan fácil que hasta tu vecino que no sabe freír un huevo puede hacerse una. Los ingredientes, te los pongo claritos: seguro que tienes casi todo en casa y si no, pues te bajas al súper (el verde, el azul, el que te pille) y listo. No me hagas un drama, que esta receta viene a salvarte la cena sin complicaciones ni historias.",
  image: "https://natirecetascaseras.wordpress.com/wp-content/uploads/2025/08/tosta-de-pollo-a-limon-con-aglio-e-limonesina-salvaje-y-rucula-rebelde.jpg",
  tags: ["Pollo", "Tosta", "Sandwich", "Cena", "Almuerzo", "Fácil"],
  ingredients: [
    "Pechuga de pollo, la heroína de esta tosta, jugosa y sin complicaciones.",
    "Pan de barra del panadero de confianza (¡no de gasolinera!).",
    "Una lima fresca para la chispa de alegría.",
    "Ajo, con garra pero sin drama.",
    "Mayonesa para el alioli con aglio e limonesina salvaje.",
    "Rúcula rebelde, para ese puntito verde y picante."
  ],
  steps: [
    "Corta la pechuga de pollo en tiras gruesas, que se note que no estás haciendo un puzzle.",
    "Corta el pan en rebanadas que aguanten el peso y tuéstalas hasta que crujan y suenen a gloria.",
    "Prepara tu “aglio e limonesina salvaje”: machaca el ajo bien, mezcla con mayonesa y añade zumo de lima fresca, salpimienta al gusto. ¡Alioli con garra!",
    "Unta ese alioli sin miedo sobre el pan tostado. ¡Sé generosa!",
    "Pon las tiras de pollo encima, sin timidez ni miramientos.",
    "Corona con la rúcula rebelde para el toque picante y fresco.",
    "Si te apetece, dale un chorrito de aceite de oliva virgen extra y pimienta negra recién molida para rematar la faena."
  ],
  natiTip: "El secreto de este alioli “aglio e limonesina salvaje” está en usar ajo machacado a mano, no triturado a lo loco, y ese chute de lima fresca que le da un ácido limpio y potente.",
  variations: [
    "Si quieres más frescura, añade unas hojas de menta fresca junto con la rúcula.",
    "Para un toque crujiente, pon unas almendras laminadas tostadas por encima.",
    "Cambia la pechuga por pollo asado que tengas de restos para un sabor más casero y jugoso.",
    "Si te gusta el picante, un poco de chile en polvo o unas gotas de tabasco en el alioli le dan un puntazo rebelde."
  ],
  accompanimentSuggestions: [
    { text: "Patatas gajo al horno", href: "#"},
    { text: "Una cerveza bien fría", href: "#"},
    { text: "Ensalada de col", href: "#"},
  ],
  relatedRecipes: [
    {
      id: 'pollo-caprese-de-supermercado',
      title: "Pollo Caprese de Supermercado",
      description: "El clásico italiano, ahora sin complicaciones y con todo el sabor.",
      image: "https://natirecetascaseras.wordpress.com/wp-content/uploads/2025/08/ollo-caprese-de-supermercado-e28093-facil-jugoso-y-con-estilo-nati-1.jpg",
      tags: ["Pollo", "Italiana", "Fácil"],
      href: "/recipes/pollo-caprese-de-supermercado",
    },
    {
      id: 'pechugas-de-pollo-jugosas-al-horno',
      title: "Pechugas de pollo jugosas al horno",
      description: "El truco definitivo para que el pollo al horno nunca más te quede seco.",
      image: "https://natirecetascaseras.wordpress.com/wp-content/uploads/2025/08/pechugas-de-pollo-jugosas-al-horno-faciles-y-rapidas-de-nati-2.jpg",
      tags: ["Pollo", "Horno", "Saludable"],
      href: "/recipes/pechugas-de-pollo-jugosas-al-horno",
    }
  ]
};

const natiQuotes = [
    "Advertencia: hoy la cocina echa chispas.",
    "Si la vida te da limones, pide sal y tequila.",
    "No cuento calorías, cuento recuerdos.",
    "Mi cocina es un caos, pero un caos delicioso.",
    "Cocinar es mi superpoder secreto. El otro es encontrar sitio para más tuppers.",
    "La vida es corta. Relame el plato.",
    "Sigue tus sueños. O la receta, que para el caso es lo mismo.",
    "La única regla en mi cocina es que si se cae al suelo, la regla de los 5 segundos se alarga a 10.",
    "El chocolate no hace preguntas tontas, el chocolate entiende.",
    "Cocino con vino. A veces, incluso se lo echo a la comida.",
    "No dejes para mañana lo que te puedes comer hoy. Y pasado. Y al otro.",
    "¿Mi estado sentimental? En una relación seria con esta receta.",
    "Que se te queme el agua es opcional. Hoy no, por favor.",
    "La paciencia es una virtud. Sobre todo cuando esperas que se enfríe la tarta."
];

const AdPlaceholderCard = () => (
  <Card className="mt-12 mb-4 bg-muted/30 border-dashed no-print">
    <CardContent className="p-4 text-center">
      <p className="text-xs text-muted-foreground">
        Este espacio está reservado para un anuncio... o para recordarte que dejes de mirar el móvil y te pongas a cocinar. 😉
      </p>
    </CardContent>
  </Card>
);

const RecipeInfoBadges = () => (
    <div className="flex flex-wrap items-center gap-4 my-6">
        <div className="flex items-center gap-2 text-muted-foreground">
            <Clock className="w-5 h-5 text-primary" />
            <span>20 min</span>
        </div>
        <Separator orientation="vertical" className="h-6" />
        <div className="flex items-center gap-2 text-muted-foreground">
            <Award className="w-5 h-5 text-primary" />
            <span>Fácil</span>
        </div>
        <Separator orientation="vertical" className="h-6" />
        <div className="flex items-center gap-2 text-muted-foreground">
            <Users className="w-5 h-5 text-primary" />
            <span>2 personas</span>
        </div>
    </div>
);


export default function RecipePage() {
  const [loadingSuggestions, setLoadingSuggestions] = useState(false);
  const [suggestions, setSuggestions] = useState<RecipeSuggestionsOutput | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [checkedIngredients, setCheckedIngredients] = useState<Set<string>>(new Set());
  const [randomQuote, setRandomQuote] = useState('');
  const [isFavorite, setIsFavorite] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    // This runs only on the client, after hydration
    setRandomQuote(natiQuotes[Math.floor(Math.random() * natiQuotes.length)]);
    
    const favorites = JSON.parse(localStorage.getItem('favoriteRecipes') || '{}');
    if (favorites[recipe.id]) {
      setIsFavorite(true);
    }
  }, []);

  const handleToggleFavorite = () => {
    const favorites = JSON.parse(localStorage.getItem('favoriteRecipes') || '{}');
    const newIsFavorite = !isFavorite;
    
    if (newIsFavorite) {
      const favRecipe: Recipe = {
        id: recipe.id,
        title: recipe.title,
        image: recipe.image,
        description: recipe.description,
        tags: recipe.tags,
        href: `/recipes/${recipe.id}`,
      };
      favorites[recipe.id] = favRecipe;
       toast({
        title: "¡Guardada!",
        description: `${recipe.title} se ha añadido a tus favoritos.`,
      });
    } else {
      delete favorites[recipe.id];
      toast({
        title: "Eliminada",
        description: `${recipe.title} se ha quitado de tus favoritos.`,
        variant: "destructive"
      });
    }
    
    localStorage.setItem('favoriteRecipes', JSON.stringify(favorites));
    setIsFavorite(newIsFavorite);
  };

  const handleIngredientCheck = (ingredient: string, checked: boolean) => {
    const newCheckedIngredients = new Set(checkedIngredients);
    if (checked) {
      newCheckedIngredients.add(ingredient);
    } else {
      newCheckedIngredients.delete(ingredient);
    }
    setCheckedIngredients(newCheckedIngredients);
  };

  const handleAddToShoppingList = () => {
    let currentList: Record<string, ShoppingListItem> = {};
    try {
      const storedList = localStorage.getItem('shoppingList');
      if (storedList) {
        currentList = JSON.parse(storedList);
         if (Array.isArray(currentList)) {
            currentList = {};
        }
      }
    } catch (error) {
        console.error("Could not parse shopping list from localStorage", error);
        currentList = {};
    }

    const ingredientsToAdd = Array.from(checkedIngredients);
    
    if (currentList[recipe.id]) {
      // Merge new ingredients with existing ones, avoiding duplicates
      const existingIngredients = currentList[recipe.id].ingredients;
      const newIngredients = new Set([...existingIngredients, ...ingredientsToAdd]);
      currentList[recipe.id].ingredients = Array.from(newIngredients);
    } else {
      // Add a new entry for the recipe
      currentList[recipe.id] = {
        recipeId: recipe.id,
        recipeTitle: recipe.title,
        ingredients: ingredientsToAdd,
      };
    }
    
    localStorage.setItem('shoppingList', JSON.stringify(currentList));
    
    toast({
      title: "¡Éxito!",
      description: `${ingredientsToAdd.length} ingrediente(s) añadido(s) a tu lista de la compra.`,
    });

    setCheckedIngredients(new Set()); // Clear selection after adding
  };

  const handleShare = async () => {
    const shareData = {
      title: recipe.title,
      text: `¡Mira esta receta increíble que encontré: ${recipe.title}!`,
      url: window.location.href,
    };
    try {
      if (navigator.share) {
        await navigator.share(shareData);
      } else {
        await navigator.clipboard.writeText(window.location.href);
        toast({
          title: '¡Enlace copiado!',
          description: 'El enlace de la receta se ha copiado en tu portapapeles.',
        });
      }
    } catch (err) {
      console.error("Error al compartir:", err);
      toast({
        variant: "destructive",
        title: 'Error',
        description: 'No se pudo compartir la receta.',
      });
    }
  };

  const handlePrint = () => {
    window.print();
  };

  const handleGetSuggestions = async () => {
    setLoadingSuggestions(true);
    setError(null);
    setSuggestions(null);
    try {
      const input: RecipeSuggestionsInput = {
        recipeName: recipe.title,
        ingredients: recipe.ingredients,
      };
      const result = await getRecipeSuggestions(input);
      setSuggestions(result);
    } catch (e) {
      setError("¡Uy! Hubo un problema al generar las sugerencias. Inténtalo de nuevo.");
      console.error(e);
    }
    setLoadingSuggestions(false);
  };


  return (
    <div className="animate-fade-in-up">
      <Card className="overflow-hidden rounded-3xl shadow-2xl print-container">
        <div className="relative no-print">
          <Image
            src={recipe.image}
            alt={recipe.title}
            width={1200}
            height={500}
            className="w-full h-80 object-cover"
            data-ai-hint="lemon chicken toast"
          />
           <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
           <div className="absolute bottom-0 left-0 p-8 text-white">
                <h1 className="text-4xl font-bold print-h1">{recipe.title}</h1>
                <p className="mt-2 text-lg max-w-3xl print-p italic text-white/90">
                    {recipe.quote}
                </p>
           </div>
           <Button variant="ghost" size="icon" onClick={handleToggleFavorite} className={cn(
                "absolute top-6 right-6 bg-white/20 backdrop-blur-sm text-white hover:bg-white/30 rounded-full h-12 w-12 no-print",
                isFavorite ? "text-red-500 hover:text-red-600" : "hover:text-red-500"
              )}>
            <Heart className={cn("h-6 w-6", isFavorite && "fill-current")} />
            <span className="sr-only">Añadir a favoritos</span>
          </Button>
        </div>

        <CardContent className="p-6 md:p-8 lg:p-10 print-content">
             <div className="prose prose-lg max-w-none text-foreground">
                <p className="lead text-xl mb-4 text-muted-foreground print-p">
                    {recipe.description}
                </p>
                
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                  <RecipeInfoBadges />
                  <div className="flex items-center gap-2 no-print">
                    <Button variant="outline" onClick={handleShare}>
                      <Share2 className="w-4 h-4 mr-2" />
                      Compartir
                    </Button>
                    <Button variant="outline" onClick={handlePrint}>
                      <Printer className="w-4 h-4 mr-2" />
                      Imprimir
                    </Button>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2 items-center my-6">
                  <Tag className="w-5 h-5 text-muted-foreground no-print" />
                  {recipe.tags.map((tag) => (
                    <Link href="#" key={tag}>
                      <Badge variant="outline" className="text-sm hover:bg-accent transition-colors no-print">
                        {tag}
                      </Badge>
                    </Link>
                  ))}
                </div>
                
                <Separator className="my-8" />

                <div className="grid md:grid-cols-5 gap-12">
                    <div className="md:col-span-2">
                        <h2 className="text-2xl font-bold mb-4 flex items-center gap-3"><CheckSquare className="text-primary" />Ingredientes</h2>
                        <ul className="space-y-4">
                          {recipe.ingredients.map((ingredient, index) => (
                            <li key={index} className="flex items-center">
                                <Checkbox 
                                  id={`ingredient-${index}`} 
                                  className="mr-3 w-5 h-5 no-print"
                                  onCheckedChange={(checked) => handleIngredientCheck(ingredient, !!checked)}
                                  checked={checkedIngredients.has(ingredient)}
                                />
                                <Label htmlFor={`ingredient-${index}`} className="text-base leading-snug">{ingredient}</Label>
                            </li>
                          ))}
                        </ul>
                         <Button 
                          onClick={handleAddToShoppingList}
                          disabled={checkedIngredients.size === 0}
                          className="mt-6 w-full no-print"
                        >
                          <ShoppingCart className="mr-2 h-4 w-4" />
                          Añadir a la lista ({checkedIngredients.size})
                        </Button>
                    </div>

                    <div className="md:col-span-3">
                         {randomQuote && (
                           <div className="p-4 rounded-2xl border border-dashed border-primary/30 bg-muted/50 mb-6 flex items-start gap-4 no-print">
                              <Sparkles className="w-10 h-10 text-muted-foreground/70 shrink-0 mt-1" />
                              <p className="text-muted-foreground/90 italic">"{randomQuote}"</p>
                           </div>
                        )}

                        <h2 className="text-2xl font-bold mb-4 flex items-center gap-3"><Flame className="text-primary" />Paso a paso (a lo Nati, con gracia)</h2>
                        <ol className="space-y-4 list-decimal pl-5">
                            {recipe.steps.map((step, index) => (
                                <li key={index}><strong>Paso {index + 1}:</strong> {step}</li>
                            ))}
                        </ol>
                    </div>
                </div>

                <Separator className="my-8" />
                
                <div className="space-y-8">
                     <div className="p-6 rounded-2xl border border-dashed border-primary/30 bg-muted/50 mb-6 flex items-start gap-4 no-print">
                        <h3 className="text-xl font-bold mb-3 flex items-center gap-2"><Lightbulb className="text-primary"/>Truquito de Nati 😉</h3>
                        <p className="text-muted-foreground">{recipe.natiTip}</p>
                     </div>

                    <div className="p-6 rounded-2xl bg-card border no-print">
                        <h3 className="text-xl font-bold mb-4 flex items-center gap-2">Otras Variantes</h3>
                        <ul className="list-disc pl-5 space-y-2 text-muted-foreground">
                            {recipe.variations.map((variation, index) => (
                                <li key={index}>{variation}</li>
                            ))}
                        </ul>
                    </div>

                     <div className="p-6 rounded-2xl border border-dashed border-secondary-foreground/20 bg-secondary/20 no-print">
                        <h3 className="text-xl font-bold mb-3 flex items-center gap-2"><UtensilsCrossed className="text-secondary-foreground/80"/>Sugerencias de acompañamiento</h3>
                        <div className="flex flex-wrap gap-3">
                            {recipe.accompanimentSuggestions.map((suggestion) => (
                                <Link href={suggestion.href} key={suggestion.text}>
                                  <Badge 
                                    variant="outline" 
                                    className="px-4 py-2 text-sm hover:bg-accent transition-colors"
                                  >
                                    {suggestion.text}
                                  </Badge>
                                </Link>
                            ))}
                        </div>
                     </div>
                </div>

                <Separator className="my-8 no-print" />

                <Card className="bg-muted/50 border-primary/20 border-dashed my-8 shadow-none no-print">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-3 text-2xl">
                      <Sparkles className="w-8 h-8 text-primary" />
                      Toque de Nati / IA
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground mb-4">Ojo, no soy Siri ni Alexa, pero te apaño la receta que da gusto. Soy Nati, tu pinche de cocina con chispa: tú pides, yo doy variaciones o sustitutos para que luzcas en tu cocina y te atrevas a experimentar.</p>
                     <Button onClick={handleGetSuggestions} disabled={loadingSuggestions}>
                      {loadingSuggestions ? 'Pensando...' : <> <Wand2 className="w-4 h-4 mr-2" /> ¡Sorpréndeme! </>}
                    </Button>

                    {loadingSuggestions && (
                      <div className="mt-4 space-y-4">
                        <Skeleton className="h-8 w-1/3" />
                        <div className="space-y-2">
                          <Skeleton className="h-4 w-full" />
                          <Skeleton className="h-4 w-4/5" />
                        </div>
                         <Skeleton className="h-8 w-1/3" />
                        <div className="space-y-2">
                          <Skeleton className="h-4 w-full" />
                          <Skeleton className="h-4 w-4/5" />
                        </div>
                      </div>
                    )}

                    {error && <p className="mt-4 text-destructive">{error}</p>}

                    {suggestions && (
                      <div className="mt-6 space-y-6">
                        <div>
                          <h3 className="text-xl font-bold mb-3 flex items-center gap-3"><Lightbulb className="text-primary" />Variaciones con chispa</h3>
                          <ul className="list-disc pl-5 space-y-2 text-muted-foreground">
                            {suggestions.variations.map((item, index) => <li key={`var-${index}`}>{item}</li>)}
                          </ul>
                        </div>
                        <div>
                          <h3 className="text-xl font-bold mb-3 flex items-center gap-3"><ChefHat className="text-primary" />Sustitutos ingeniosos</h3>
                          <ul className="list-disc pl-5 space-y-2 text-muted-foreground">
                             {suggestions.substitutions.map((item, index) => <li key={`sub-${index}`}>{item}</li>)}
                          </ul>
                        </div>
                      </div>
                    )}

                  </CardContent>
                </Card>
                <NatiSignature />
                <AdPlaceholderCard />
              </div>
        </CardContent>
      </Card>
      
      {recipe.relatedRecipes && recipe.relatedRecipes.length > 0 && (
        <div className="mt-12 no-print">
            <Separator className="my-8" />
            <h2 className="text-3xl font-bold text-center mb-8">Otras recetas que te van a flipar</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {recipe.relatedRecipes.map((relatedRecipe) => (
                    <RecipeCard key={relatedRecipe.id} recipe={relatedRecipe} />
                ))}
            </div>
            <div className="text-center mt-8">
                <Button asChild variant="outline">
                    <Link href="/categories">
                        Ver más recetas <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                </Button>
            </div>
        </div>
        )}
    </div>
  );
}
