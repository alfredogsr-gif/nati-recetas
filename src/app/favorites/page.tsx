import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Heart } from "lucide-react";
import Link from "next/link";

export default function FavoritesPage() {
  return (
    <div className="flex justify-center items-center h-full">
      <Card className="w-full max-w-md text-center shadow-lg rounded-2xl">
        <CardHeader>
          <div className="mx-auto bg-primary/10 p-4 rounded-full w-fit">
            <Heart className="w-12 h-12 text-primary" />
          </div>
          <CardTitle className="mt-4 text-2xl font-bold">❤️ Favoritos</CardTitle>
          <CardDescription>
            Guarda tus recetas preferidas para tenerlas siempre a mano. ¡Tu selección personal siempre lista!
          </CardDescription>
        </CardHeader>
        <CardContent>
          <p className="mb-6 text-muted-foreground">
            Aún no has guardado ninguna receta. ¡Explora y encuentra tus próximas comidas favoritas!
          </p>
          <Button asChild>
            <Link href="/">Explorar recetas</Link>
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
