import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ShoppingCart } from "lucide-react";
import Link from "next/link";

export default function ShoppingListPage() {
  return (
    <div className="flex justify-center items-center h-full">
      <Card className="w-full max-w-md text-center shadow-lg rounded-2xl">
        <CardHeader>
          <div className="mx-auto bg-primary/10 p-4 rounded-full w-fit">
            <ShoppingCart className="w-12 h-12 text-primary" />
          </div>
          <CardTitle className="mt-4 text-2xl font-bold">🛒 Lista de la Compra</CardTitle>
          <CardDescription>
            Añade con un clic los ingredientes de tus recetas favoritas a tu lista para que no falte nada. ¡Nunca más olvides nada!
          </CardDescription>
        </CardHeader>
        <CardContent>
          <p className="mb-6 text-muted-foreground">
            Tu lista de la compra está vacía. Añade ingredientes desde las recetas que te gusten.
          </p>
          <Button asChild>
            <Link href="/">Buscar recetas</Link>
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
