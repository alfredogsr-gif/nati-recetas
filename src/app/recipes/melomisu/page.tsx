// Esta página utiliza la plantilla dinámica de [slug]
// para renderizar el contenido de la receta.
// No se necesita contenido estático aquí.
// El componente se encuentra en /src/app/recipes/[slug]/page.tsx
'use client';
import RecipePage from '../[slug]/page';

export default function MelomisuPage() {
  return <RecipePage params={{ slug: 'melomisu' }} />;
}
