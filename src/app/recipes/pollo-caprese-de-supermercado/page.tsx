
import Image from 'next/image';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { Badge } from '@/components/ui/badge';
import { ChefHat, Flame, Salad, Heart, Clock, Award, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function RecipePage() {
  return (
    <div className="animate-fade-in-up">
      <Card className="overflow-hidden rounded-3xl shadow-2xl">
        <div className="relative">
          <Image
            src="https://natirecetascaseras.wordpress.com/wp-content/uploads/2025/08/ollo-caprese-de-supermercado-e28093-facil-jugoso-y-con-estilo-nati-1.jpg"
            alt="Pollo Caprese de Supermercado"
            width={1200}
            height={500}
            className="w-full h-80 object-cover"
            data-ai-hint="chicken caprese"
          />
           <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
           <div className="absolute bottom-0 left-0 p-8 text-white">
                <Badge variant="secondary" className="mb-2 text-sm bg-black/30 backdrop-blur-sm border-white/20">Receta del Día</Badge>
                <h1 className="text-4xl font-bold">Pollo Caprese de Supermercado</h1>
                <p className="mt-2 text-lg max-w-3xl">
                    El clásico italiano, ahora sin complicaciones y con todo el sabor que te hace decir ‘wow’ en el primer bocado.
                </p>
           </div>
           <Button variant="ghost" size="icon" className="absolute top-6 right-6 bg-white/20 backdrop-blur-sm text-white hover:bg-white/30 hover:text-red-500 rounded-full h-12 w-12">
            <Heart className="h-6 w-6" />
            <span className="sr-only">Añadir a favoritos</span>
          </Button>
        </div>

        <CardContent className="p-6 md:p-8 lg:p-10">
            <div className="flex flex-wrap gap-4 mb-8">
                <Badge variant="secondary" className="px-4 py-2 text-base rounded-lg">
                    <Award className="w-4 h-4 mr-2" /> Fácil
                </Badge>
                <Badge variant="secondary" className="px-4 py-2 text-base rounded-lg">
                    <Clock className="w-4 h-4 mr-2" /> 30 min
                </Badge>
            </div>
            <div className="prose prose-lg max-w-none text-foreground">
                <p className="lead text-xl mb-8 text-muted-foreground">
                    ✨ Olvídate de complicaciones: este Pollo Caprese se hace con ingredientes que encuentras en cualquier supermercado y sigue siendo un plato elegante y sabroso. Jugoso por dentro, dorado por fuera, con tomate, mozzarella y albahaca fresca… y ese toque dulce de balsámico que hace que quieras mojar pan sin parar.
                </p>

                <div className="grid md:grid-cols-5 gap-8">
                    <div className="md:col-span-2">
                        <h2 className="text-2xl font-bold mb-4 flex items-center gap-3"><ChefHat className="text-primary" />Ingredientes (para 4 personas)</h2>
                        <ul className="space-y-3 list-disc pl-5">
                            <li>4 pechugas de pollo (puedes pedirlas limpias en el súper)</li>
                            <li>250 g de tomates cherry (fáciles, frescos o en cajita)</li>
                            <li>200 g de mozzarella fresca (bolitas o bloque que cortas tú)</li>
                            <li>2 cucharadas de aceite de oliva virgen extra</li>
                            <li>2 dientes de ajo (o un poquito de ajo en polvo si no quieres pelarlos)</li>
                            <li>Un puñado de hojas de albahaca fresca (o el bote de hojas que venden ya listas)</li>
                            <li>Sal y pimienta al gusto</li>
                            <li>50 ml de vinagre balsámico (el del supermercado va perfecto)</li>
                            <li>1 cucharadita de miel (la que tengas a mano)</li>
                        </ul>
                    </div>

                    <div className="md:col-span-3">
                        <h2 className="text-2xl font-bold mb-4 flex items-center gap-3"><Flame className="text-primary" />Paso a paso (a lo Nati, con gracia)</h2>
                        <ol className="space-y-4 list-decimal pl-5">
                            <li><strong>Prepara el pollo:</strong> Salpimienta las pechugas y míralas con orgullo. Este es tu lienzo, ¡así que dale amor!</li>
                            <li><strong>Dora el pollo:</strong> En una sartén grande con aceite de oliva caliente, dora las pechugas 2-3 minutos por cada lado. No busques dorado perfecto, solo ese toque que dice “aquí empieza la magia”. Retira y reserva.</li>
                            <li><strong>Los tomates se ponen guapos:</strong> En la misma sartén, añade los tomates cherry y el ajo. Cocina 3-4 minutos, que se ablanden pero sigan firmes, como una fiesta en la sartén.</li>
                            <li><strong>Hora del montaje:</strong> Pon el pollo en una bandeja de horno. Cubre con tomates cherry, mozzarella y hojas de albahaca. Mira qué colorido, parece una obra de arte rápida.</li>
                            <li><strong>Balsámico y miel:</strong> Mezcla el vinagre balsámico con la miel y échalo por encima, sin miedo. Esto es lo que hace que tu cocina huela a gloria.</li>
                            <li><strong>Horno mágico:</strong> Hornea 10-12 minutos a 200 °C. La mozzarella debe fundirse y dorarse un poquito. Tu pollo va a estar jugoso y el aroma… uff, ¡caprese total!</li>
                            <li><strong>Servir y flipar:</strong> Saca del horno, añade unas hojas de albahaca extra y un chorrito más de balsámico si quieres. Pan a mano y a disfrutar sin filtros.</li>
                        </ol>
                    </div>
                </div>

                <Separator className="my-8" />
                
                <Card className="bg-muted/50 border-primary/20 border-dashed my-8 shadow-none">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-3 text-2xl">
                      <Sparkles className="w-8 h-8 text-primary" />
                      Toque de Nati / IA
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground">Ojo, no soy Siri ni Alexa, pero te apaño la receta que da gusto. Soy Nati, tu pinche de cocina con chispa: tú pides, yo doy variaciones o sustitutos para que luzcas en tu cocina y te atrevas a experimentar.</p>
                    <p className="font-semibold mt-2">Truquito de Nati incluido: siempre un consejo extra para que tu receta luzca más.</p>
                  </CardContent>
                </Card>
                
                <div className="grid md:grid-cols-2 gap-8">
                     <div>
                        <h3 className="text-xl font-bold mb-3">Truquito de Nati 😉</h3>
                        <p className="text-muted-foreground">Si quieres un extra canalla, añade unas lonchas de jamón serrano encima antes de hornear. Te lo digo: el aroma es criminal y el sabor… ni te cuento.</p>
                     </div>
                     <div>
                        <h3 className="text-xl font-bold mb-3">Variaciones</h3>
                        <ul className="list-disc pl-5 space-y-1 text-muted-foreground">
                            <li><strong>Tomates cherry</strong> → tomate normal en rodajas finas.</li>
                            <li><strong>Mozzarella</strong> → burrata para un corazón extra cremoso.</li>
                            <li>Unas <strong>aceitunas negras</strong> picadas para un giro mediterráneo más fuerte.</li>
                        </ul>
                     </div>
                </div>
                 <Separator className="my-8" />
                <div>
                     <h3 className="text-xl font-bold mb-3 flex items-center gap-3"><Salad className="text-primary" />Sugerencias de acompañamiento</h3>
                     <div className="flex flex-wrap gap-4">
                        <Badge variant="outline" className="px-4 py-2 text-sm">Pan rústico para mojar</Badge>
                        <Badge variant="outline" className="px-4 py-2 text-sm">Ensalada verde rápida</Badge>
                        <Badge variant="outline" className="px-4 py-2 text-sm">Arroz o quinoa</Badge>
                     </div>
                </div>
            </div>
        </CardContent>
      </Card>
    </div>
  );
}
