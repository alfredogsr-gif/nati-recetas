
'use client';
import { RecipeContent } from '../[slug]/page';
import { allRecipes } from '@/lib/recipes';
import { notFound } from 'next/navigation';

export default function TostaDePolloLimonPage() {
  const recipe = allRecipes.find((r) => r.id === 'tosta-de-pollo-a-limon');
  
  if (!recipe) {
    notFound();
  }

  return <RecipeContent recipe={recipe} />;
}
