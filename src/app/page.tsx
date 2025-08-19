import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowRight, BookOpen, Dices, Flame, Sparkles } from "lucide-react";
import Link from 'next/link';

const features = [
  {
    title: "Virales",
    description: "Las recetas más populares y recomendadas del momento.",
    icon: <Flame className="w-8 h-8 text-primary" />,
    href: "#",
    hint: "popular food",
  },
  {
    title: "Caja Mágica",
    description: "Recetas sorpresa según tus gustos e ingredientes.",
    icon: <Sparkles className="w-8 h-8 text-primary" />,
    href: "#",
    hint: "mystery box",
  },
  {
    title: "Ruleta",
    description: "Deja que el azar elija tu próxima deliciosa comida.",
    icon: <Dices className="w-8 h-8 text-primary" />,
    href: "#",
    hint: "food roulette",
  },
  {
    title: "1000 Libros",
    description: "Colección de recetas y tips de nuestros mejores chefs.",
    icon: <BookOpen className="w-8 h-8 text-primary" />,
    href: "#",
    hint: "recipe book",
  },
];

export default function Home() {
  return (
    <div className="animate-fade-in-up">
      <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-2">Bienvenido a Recetas Mágicas</h1>
      <p className="text-muted-foreground mb-8">Descubre tu próxima aventura culinaria.</p>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6">
        {features.map((feature) => (
          <Link href={feature.href} key={feature.title} className="group">
            <Card className="h-full bg-card hover:bg-accent/50 transition-colors duration-300 shadow-md hover:shadow-xl rounded-2xl border-transparent hover:border-primary/20">
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <div className="flex items-center gap-4">
                  {feature.icon}
                  <CardTitle className="text-2xl font-headline font-semibold text-card-foreground">{feature.title}</CardTitle>
                </div>
                <ArrowRight className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-transform group-hover:translate-x-1" />
              </CardHeader>
              <CardContent>
                <CardDescription className="text-base text-muted-foreground">{feature.description}</CardDescription>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  );
}
