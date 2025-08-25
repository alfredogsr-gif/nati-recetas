
'use client';

import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card";
import { PartyPopper, Salad, Beef, Carrot, Snowflake, ArrowRight, Apple, Sprout } from 'lucide-react';
import { allRecipes } from "@/lib/recipes";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import Image from "next/image";

const appetizerCategories = [
    {
        name: "Canapés Salados",
        description: "Bocados con queso, pescado y sabores intensos.",
        href: "/categories/canapes-salados",
        icon: <Beef className="w-8 h-8 text-primary" />,
        image: "https://natirecetascaseras.wordpress.com/wp-content/uploads/2025/07/canape-el-manchego-se-sale.jpg",
        dataAiHint: "salty canapes"
    },
    {
        name: "Canapés Dulces",
        description: "El toque goloso para empezar o terminar la fiesta.",
        href: "/categories/canapes-dulces",
        icon: <Apple className="w-8 h-8 text-primary" />,
        image: "https://natirecetascaseras.wordpress.com/wp-content/uploads/2025/08/canape-dulce-bocados-de-frutos-del-bosque.jpg",
        dataAiHint: "sweet canapes"
    },
    {
        name: "Canapés Veggies",
        description: "Ideas frescas y originales sin ingredientes de origen animal.",
        href: "/categories/canapes-veganos",
        icon: <Sprout className="w-8 h-8 text-primary" />,
        image: "https://natirecetascaseras.wordpress.com/wp-content/uploads/2025/08/canape-vegano-rollitos-verde-rebelde.jpg",
        dataAiHint: "vegan canapes"
    },
    {
        name: "Especial Navidad",
        description: "Los clásicos que no pueden faltar en tus celebraciones.",
        href: "/categories/navidad",
        icon: <Snowflake className="w-8 h-8 text-primary" />,
        image: "https://natirecetascaseras.wordpress.com/wp-content/uploads/2025/07/canape-el-brie-se-suelta-la-melena-1.jpg",
        dataAiHint: "christmas appetizer"
    }
];

export default function AppetizersPage() {
  return (
    <div className="animate-fade-in-up">
      <div className="text-center mb-12">
        <div className="mx-auto bg-primary/10 p-4 rounded-full w-fit mb-4">
            <PartyPopper className="w-12 h-12 text-primary" />
        </div>
        <h1 className="text-4xl font-bold text-foreground">Aperitivos y Canapés</h1>
        <p className="text-xl text-muted-foreground mt-2">El arte de empezar con buen pie. ¡Aquí tienes ideas para todos los gustos!</p>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {appetizerCategories.map((category) => (
            <Link href={category.href} key={category.name} className="group">
                <Card className="overflow-hidden rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 h-full flex flex-col">
                    <div className="relative h-48 w-full">
                        <Image
                            src={category.image}
                            alt={category.name}
                            fill
                            style={{objectFit: 'cover'}}
                            className="group-hover:scale-105 transition-transform duration-300"
                            data-ai-hint={category.dataAiHint}
                        />
                    </div>
                     <CardHeader>
                        <div className="flex items-center gap-3">
                            {category.icon}
                            <CardTitle className="text-xl font-bold">{category.name}</CardTitle>
                        </div>
                    </CardHeader>
                    <CardContent className="flex-grow">
                        <p className="text-muted-foreground">{category.description}</p>
                    </CardContent>
                    <CardFooter>
                         <Button className="w-full group-hover:bg-accent group-hover:text-accent-foreground transition-colors">
                            Ver recetas <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                        </Button>
                    </CardFooter>
                </Card>
            </Link>
        ))}
      </div>

    </div>
  );
}
