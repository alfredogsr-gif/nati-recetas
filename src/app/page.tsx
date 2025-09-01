
'use client';

import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowRight, BookOpen, Dices, Sparkles, Flame, Search, MessageSquareQuote } from "lucide-react";
import Link from 'next/link';
import Image from 'next/image';
import { Input } from "@/components/ui/input";
import { useEffect, useState } from "react";
import type { Recipe } from "@/lib/recipes";
import WelcomeGift from "@/components/welcome-gift";
import { allRecipes } from "@/lib/recipes";
import { RecipeCard } from "@/components/recipe-card";
import { RoulettePromo } from "@/components/roulette-promo";
import { useRouter } from "next/navigation";


const mainFeatures = [
  {
    title: "Caja Mágica",
    description: "¿Qué cocino hoy? Dime qué tienes y creo una receta para ti.",
    href: "/magic-box",
    icon: <Sparkles className="w-8 h-8 text-primary" />,
    dataAiHint: "mystery box"
  },
];

const natiQuotes = [
    "Advertencia: hoy la cocina echa chispas.",
    "Si la vida te da limones, pide sal y tequila.",
    "No cuento calorías, cuento recuerdos.",
    "Mi cocina es un caos, pero un caos delicioso.",
    "Cocinar es mi superpoder secreto. El otro es encontrar sitio para más tuppers.",
    "La vida es corta. Relame el plato.",
    "Sigue tus sueños. O la receta, que para el caso es lo mismo.",
    "La única regla en mi cocina es que si se te cae al suelo, la regla de los 5 segundos se alarga a 10.",
    "El chocolate no hace preguntas tontas, el chocolate entiende.",
    "Cocino con vino. A veces, incluso se lo echo a la comida.",
    "No dejes para mañana lo que te puedes comer hoy. Y pasado. Y al otro.",
    "¿Mi estado sentimental? En una relación seria con esta receta.",
    "Que se te queme el agua es opcional. Hoy no, por favor.",
    "La paciencia es una virtud. Sobre todo cuando esperas que se enfríe la tarta.",
    "Hoy cocino yo, mañana ya veremos.",
    "La cocina es mi terapia. El chocolate, mi terapeuta.",
    "Si huele a ajo, es que algo bueno se está cociendo.",
    "Mi receta secreta es el doble de queso y ninguna culpa.",
    "Equilibrio es tener una ensalada en una mano y una croqueta en la otra."
];

const welcomeQuotes = [
    "¿Listo/a para liarla en la cocina?",
    "Hoy la cocina echa chispas.",
    "Advertencia: mis recetas son adictivas.",
    "El delantal está listo, ¿y tú?",
    "Que tiemblen los fogones, ¡hemos llegado!",
    "Hoy se come bueno, bonito y canalla."
];

const recipeSections: {title: string, recipes: Recipe[]}[] = [
    {
        title: "Recomendadas para ti ⭐",
        recipes: allRecipes.filter(r => ['tosta-de-pollo-a-limon', 'rodaballo-al-horno-con-tomates-cherry-explosivos-y-cebolla-caramelizada-de-pelicula', 'arroz-con-leche-cremoso-canalla'].includes(r.id))
    },
    {
        title: "Éxitos de Nati 🔥",
        recipes: allRecipes.filter(r => ['empanada-de-atun-nacidas-y-pescadas', 'croquetas-de-pollo-caseras-y-crujientes', 'filetes-rusos-caseros'].includes(r.id))
    },
     {
        title: "Postres 🍰",
        recipes: allRecipes.filter(r => ['melomisu', 'alfajormisu', 'bizcocho-miso-caramelo-salado'].includes(r.id))
    }
]

export default function Home() {
  const [randomQuote, setRandomQuote] = useState('');
  const [randomWelcome, setRandomWelcome] = useState('');
  const [searchQuery, setSearchQuery] = useState("");
  const router = useRouter();

  useEffect(() => {
    // This runs only on the client, after hydration
    setRandomQuote(natiQuotes[Math.floor(Math.random() * natiQuotes.length)]);
    setRandomWelcome(welcomeQuotes[Math.floor(Math.random() * welcomeQuotes.length)]);
  }, []);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      router.push(`/search?q=${encodeURIComponent(searchQuery.trim())}`);
    }
  };

  return (
    <div className="animate-fade-in-up space-y-8">
      {/* Welcome and Search */}
      <div className="text-center p-4">
        <div className="flex flex-col items-center justify-center mb-4">
            <Image
                src="https://natirecetascaseras.wordpress.com/wp-content/uploads/2025/07/logo-estudio-de-diseno-circular-femenino-rosa-y-negro-2.png"
                alt="Nati recetas Logo"
                width={80}
                height={80}
                className="rounded-full shadow-lg"
            />
             <p 
                className="text-4xl text-primary mt-2"
                style={{ fontFamily: "'Dancing Script', cursive" }}
              >
                Nati recetas 🍃
            </p>
        </div>
        <h1 className="text-4xl font-bold text-primary mb-2">{randomWelcome || '¡A cocinar!'}</h1>
        <p className="text-muted-foreground mb-6">Busca una receta, déjate sorprender o simplemente cotillea un poco.</p>
        <form onSubmit={handleSearch} className="relative w-full max-w-lg mx-auto">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
          <Input 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Buscar por ingrediente, nombre, ¡lo que sea!" 
            className="pl-12 rounded-full text-base" 
          />
        </form>
      </div>

      <WelcomeGift />

      {/* Featured Recipe of the day */}
      <Link href="/recipes/pollo-caprese-de-supermercado" className="block">
        <div className="relative rounded-3xl overflow-hidden shadow-2xl group cursor-pointer">
          <Image src="https://natirecetascaseras.wordpress.com/wp-content/uploads/2025/08/ollo-caprese-de-supermercado-e28093-facil-jugoso-y-con-estilo-nati-1.jpg" alt="Pollo Caprese de Supermercado" width={1200} height={600} className="w-full h-64 object-cover transition-transform duration-300 group-hover:scale-105" data-ai-hint="chicken caprese" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
          <div className="absolute bottom-0 left-0 p-6">
            <h2 className="text-white text-sm font-semibold uppercase tracking-wider">Receta del día</h2>
            <h3 className="text-white text-3xl font-bold mt-1">Pollo Caprese de Supermercado</h3>
            <p className="text-white/80 mt-2 max-w-lg">El clásico italiano, ahora sin complicaciones y con todo el sabor que te hace decir ‘wow’ en el primer bocado.</p>
          </div>
        </div>
      </Link>
      
      <RoulettePromo />

      {/* Quick Access Buttons */}
      <div className="grid grid-cols-1 gap-4">
        {mainFeatures.map((feature) => (
          <Link href={feature.href} key={feature.title} className="group">
            <Card className="h-full bg-card hover:bg-card/80 transition-colors duration-300 shadow-md hover:shadow-xl rounded-2xl border-transparent hover:border-primary/20">
                <CardContent className="p-6 flex items-center gap-6">
                    {feature.icon}
                    <div>
                        <h3 className="text-lg font-bold text-card-foreground">{feature.title}</h3>
                        <p className="text-muted-foreground text-sm">{feature.description}</p>
                    </div>
                </CardContent>
            </Card>
          </Link>
        ))}
      </div>
      
      {/* Nati's Quote of the day */}
      {randomQuote && (
        <Card className="bg-muted/50 border-primary/20 border-dashed shadow-none">
          <CardContent className="p-6 flex items-center gap-6">
            <MessageSquareQuote className="w-12 h-12 text-primary/80 shrink-0" />
            <div>
              <p className="font-semibold text-foreground text-lg">"{randomQuote}"</p>
              <p className="text-sm text-muted-foreground mt-1">🍃</p>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Recipe Sections */}
      {recipeSections.map((section) => (
          <div key={section.title}>
              <h2 className="text-2xl font-bold text-foreground mb-4">{section.title}</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
                  {section.recipes.map((recipe) => (
                      <RecipeCard key={recipe.id} recipe={recipe} />
                  ))}
              </div>
          </div>
      ))}
      
    </div>
  );
}
