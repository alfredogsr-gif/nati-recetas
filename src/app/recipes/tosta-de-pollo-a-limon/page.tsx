// Esta página utiliza la plantilla dinámica de [slug]
// para renderizar el contenido de la receta.
// No se necesita contenido estático aquí.
// El componente se encuentra en /src/app/recipes/[slug]/page.tsx
'use client';
import RecipeContent from '../[slug]/page';
import { allRecipes } from '@/lib/recipes';
import { notFound } from 'next/navigation';

export default function TostaDePolloLimonPage() {
  const recipe = allRecipes.find((r) => r.id === 'tosta-de-pollo-a-limon');
  
  if (!recipe) {
    notFound();
  }

  return <RecipeContent recipe={recipe} />;
}
