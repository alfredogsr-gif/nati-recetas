
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowRight, BookOpen, Dices, Sparkles, Flame, Search } from "lucide-react";
import Link from 'next/link';
import Image from 'next/image';
import { Input } from "@/components/ui/input";

const mainFeatures = [
  {
    title: "Caja Mágica",
    description: "Recetas sorpresa según tus gustos.",
    href: "#",
    icon: <Sparkles className="w-8 h-8 text-primary" />,
    dataAiHint: "mystery box"
  },
  {
    title: "Ruleta",
    description: "Deja que el azar elija por ti.",
    href: "#",
    icon: <Dices className="w-8 h-8 text-primary" />,
    dataAiHint: "food roulette"
  },
];

const recipeSections = [
    {
        title: "Virales 🔥",
        recipes: [
            { id: 1, name: "Tosta de pollo a limón", image: "https://natirecetascaseras.wordpress.com/wp-content/uploads/2025/08/tosta-de-pollo-a-limon-con-aglio-e-limonesina-salvaje-y-rucula-rebelde.jpg", dataAiHint: "lemon chicken toast", href: "/recipes/tosta-de-pollo-a-limon" },
            { id: 2, name: "Café Dalgona", image: "https://placehold.co/400x300.png", dataAiHint: "dalgona coffee", href: "#" },
            { id: 3, name: "Cloud Bread", image: "https://placehold.co/400x300.png", dataAiHint: "cloud bread", href: "#" },
        ]
    },
    {
        title: "Recomendadas para ti ⭐",
        recipes: [
            { id: 4, name: "Pechugas de pollo jugosas al horno", image: "https://natirecetascaseras.wordpress.com/wp-content/uploads/2025/08/pechugas-de-pollo-jugosas-al-horno-faciles-y-rapidas-de-nati-2.jpg", dataAiHint: "baked chicken breast", href: "/recipes/pechugas-de-pollo-jugosas-al-horno" },
            { id: 5, name: "Ensalada César con pollo crujiente", image: "https://placehold.co/400x300.png", dataAiHint: "chicken caesar salad", href: "#" },
            { id: 6, name: "Tacos de carnitas", image: "https://placehold.co/400x300.png", dataAiHint: "carnitas tacos", href: "#" },
        ]
    },
     {
        title: "Postres 🍰",
        recipes: [
            { id: 7, name: "Tarta de queso La Viña", image: "https://placehold.co/400x300.png", dataAiHint: "basque cheesecake", href: "#" },
            { id: 8, name: "Mug-cake de chocolate", image: "https://placehold.co/400x300.png", dataAiHint: "chocolate mug cake", href: "#" },
            { id: 9, name: "Brownies de aguacate", image: "https://placehold.co/400x300.png", dataAiHint: "avocado brownies", href: "#" },
        ]
    }
]

export default function Home() {
  return (
    <div className="animate-fade-in-up space-y-8">
      {/* Welcome and Search */}
      <div className="text-center p-4">
        <h1 className="text-4xl font-bold text-primary mb-2">¡Bienvenida, Nati!</h1>
        <p className="text-muted-foreground mb-6">Aquí empieza la aventura. Busca una receta o déjate sorprender.</p>
        <div className="relative w-full max-w-lg mx-auto">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
          <Input 
            placeholder="Buscar por ingrediente, nombre, ¡lo que sea!" 
            className="pl-12 rounded-full text-base" 
          />
        </div>
      </div>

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
      
      {/* Quick Access Buttons */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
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

      {/* Recipe Sections */}
      {recipeSections.map((section) => (
          <div key={section.title}>
              <h2 className="text-2xl font-bold text-foreground mb-4">{section.title}</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
                  {section.recipes.map((recipe) => (
                      <Link href={recipe.href || '#'} key={recipe.id}>
                        <Card className="overflow-hidden rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 group">
                            <Image src={recipe.image} alt={recipe.name} width={400} height={300} className="w-full h-40 object-cover group-hover:scale-105 transition-transform" data-ai-hint={recipe.dataAiHint} />
                            <CardContent className="p-4 bg-card">
                                <h3 className="font-semibold truncate text-card-foreground">{recipe.name}</h3>
                            </CardContent>
                        </Card>
                      </Link>
                  ))}
              </div>
          </div>
      ))}
      
    </div>
  );
}
