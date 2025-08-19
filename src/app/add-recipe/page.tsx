import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { PlusCircle } from "lucide-react";

export default function AddRecipePage() {
  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">Añadir Nueva Receta</h1>
      <Card className="w-full shadow-lg rounded-2xl">
        <CardHeader>
          <div className="flex items-center gap-4">
            <PlusCircle className="w-8 h-8 text-primary" />
            <CardTitle className="text-2xl">Crea tu propia receta</CardTitle>
          </div>
          <CardDescription>
            Rellena el formulario para añadir una nueva receta a tu colección personal.
          </CardDescription>
        </CardHeader>
        <CardContent>
            <p className="text-muted-foreground">El formulario para añadir recetas estará disponible aquí próximamente.</p>
        </CardContent>
      </Card>
    </div>
  );
}
