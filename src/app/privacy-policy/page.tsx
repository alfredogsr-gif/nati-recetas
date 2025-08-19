
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Shield } from "lucide-react";

export default function PrivacyPolicyPage() {
  return (
    <div className="animate-fade-in-up">
      <Card className="w-full max-w-4xl mx-auto shadow-lg rounded-2xl">
        <CardHeader>
          <div className="flex items-center gap-4">
            <Shield className="w-8 h-8 text-primary" />
            <CardTitle className="text-3xl">Política de Privacidad</CardTitle>
          </div>
        </CardHeader>
        <CardContent className="prose prose-lg max-w-none text-foreground">
          <p>
            ¡Hola! Aquí Nati. Me tomo tu privacidad tan en serio como me tomo un buen sofrito.
          </p>
          <p>
            Actualmente, esta app es mi rincón personal para compartir recetas y no recoge ningún dato personal tuyo. No hay registros, no hay seguimiento, no hay nada que no sea disfrutar de la cocina.
          </p>
          <p>
            Cuando en el futuro haga sorteos, lance e-books o necesite tu email para enviarte alguna sorpresa, actualizaré esta sección para explicarte claramente qué datos necesito, por qué y cómo los guardaré con el mismo cariño que guardo mis recetas secretas.
          </p>
          <p>
            De momento, puedes navegar con total tranquilidad. Tu único riesgo aquí es que te entre hambre.
          </p>
          <p className="font-bold">
            ¡A cocinar!
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
