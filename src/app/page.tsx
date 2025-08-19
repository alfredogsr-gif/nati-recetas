import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowRight } from "lucide-react";
import Link from 'next/link';
import Image from 'next/image';

const features = [
  {
    title: "Virales",
    description: "Las recetas más populares del momento.",
    href: "#",
    image: "https://placehold.co/600x400.png",
    dataAiHint: "popular food",
  },
  {
    title: "Caja Mágica",
    description: "Recetas sorpresa según tus gustos.",
    href: "#",
    image: "https://placehold.co/600x400.png",
    dataAiHint: "mystery box",
  },
  {
    title: "Ruleta",
    description: "Deja que el azar elija por ti.",
    href: "#",
    image: "https://placehold.co/600x400.png",
    dataAiHint: "food roulette",
  },
  {
    title: "1000 Libros",
    description: "Colección de nuestros mejores chefs.",
    href: "#",
    image: "https://placehold.co/600x400.png",
    dataAiHint: "recipe book",
  },
];

export default function Home() {
  return (
    <div className="animate-fade-in-up">
      <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-2">Bienvenido a Recetas Mágicas</h1>
      <p className="text-muted-foreground mb-8">Descubre tu próxima aventura culinaria.</p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {features.map((feature) => (
          <Link href={feature.href} key={feature.title} className="group">
            <Card className="h-full overflow-hidden rounded-2xl shadow-md hover:shadow-xl transition-all duration-300">
              <div className="relative h-48 w-full">
                <Image 
                  src={feature.image} 
                  alt={feature.title} 
                  layout="fill" 
                  objectFit="cover"
                  data-ai-hint={feature.dataAiHint}
                  className="transition-transform duration-300 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <div className="absolute bottom-0 left-0 p-4">
                  <h3 className="text-2xl font-bold text-white">{feature.title}</h3>
                </div>
                <ArrowRight className="absolute top-4 right-4 w-6 h-6 text-white/80 group-hover:text-white transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
              </div>
              <CardContent className="p-4 bg-card">
                <p className="text-muted-foreground">{feature.description}</p>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  );
}
