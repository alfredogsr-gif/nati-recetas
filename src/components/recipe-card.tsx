
import Image from 'next/image';
import Link from 'next/link';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

export interface Recipe {
  id: string;
  title: string;
  description: string;
  image: string;
  tags?: string[];
}

interface RecipeCardProps {
  recipe: Recipe;
}

export function RecipeCard({ recipe }: RecipeCardProps) {
  // Ensure the link is properly formed for recipes that might not be in the main app directory yet
  const recipeLink = recipe.id.startsWith('http') ? recipe.id : `/recipes/${recipe.id}`;

  return (
    <Link href={recipeLink} className="group block">
      <Card className="overflow-hidden rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 h-full flex flex-col">
        <div className="relative">
          <Image 
            src={recipe.image} 
            alt={recipe.title} 
            width={400} 
            height={300} 
            className="w-full h-56 object-cover group-hover:scale-105 transition-transform duration-300"
            data-ai-hint={recipe.title}
          />
        </div>
        <CardContent className="p-6 flex-grow flex flex-col">
          <h3 className="text-xl font-bold text-foreground mb-2">{recipe.title}</h3>
          <p className="text-muted-foreground text-sm mb-4 flex-grow">{recipe.description}</p>
          <div className="flex flex-wrap gap-2 mt-auto">
            {recipe.tags?.slice(0, 3).map((tag) => (
              <Badge key={tag} variant="secondary">{tag}</Badge>
            ))}
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}

    