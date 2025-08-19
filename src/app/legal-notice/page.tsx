
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ScrollText } from "lucide-react";

export default function LegalNoticePage() {
  return (
    <div className="animate-fade-in-up">
      <Card className="w-full max-w-4xl mx-auto shadow-lg rounded-2xl">
        <CardHeader>
          <div className="flex items-center gap-4">
            <ScrollText className="w-8 h-8 text-primary" />
            <CardTitle className="text-3xl">Aviso Legal</CardTitle>
          </div>
        </CardHeader>
        <CardContent className="prose prose-lg max-w-none text-foreground">
            <p>
                Este es el rinconcito legal de la app de Nati Recetas, para que todo esté más claro que el caldo de un buen puchero.
            </p>

            <h4 className="font-bold">Titularidad:</h4>
            <p>
                Esta aplicación y todo su contenido original, incluyendo recetas, fotos y textos con mi estilo inconfundible, son propiedad de Nati Recetas Caseras. Fueron creados con mucho cariño y muchas horas en la cocina.
            </p>

            <h4 className="font-bold">Uso del contenido:</h4>
            <p>
                Puedes usar mis recetas para cocinar, disfrutar y compartir la comida con tu gente. ¡Para eso están! Pero, por favor, no copies el contenido para usarlo en tu propia web, libro o cualquier otro proyecto comercial sin hablar conmigo antes. ¡Respetemos el trabajo de los demás!
            </p>

             <h4 className="font-bold">Responsabilidad:</h4>
            <p>
                Las recetas están probadas y funcionan, pero la cocina tiene su magia y a veces las cosas no salen como uno espera. No me hago responsable si se te quema el bizcocho, pero sí te animo a que lo intentes de nuevo. La práctica hace al chef.
            </p>
            
            <p>
                Para cualquier duda, puedes contactarme a través de mis redes sociales.
            </p>

        </CardContent>
      </Card>
    </div>
  );
}
