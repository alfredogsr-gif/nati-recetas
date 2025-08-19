
'use client';

import { zodResolver } from "@hookform/resolvers/zod";
import { useFieldArray, useForm } from "react-hook-form";
import * as z from "zod";
import { PlusCircle, Trash2, Send } from "lucide-react";

import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";

const recipeFormSchema = z.object({
  title: z.string().min(3, { message: "El título debe tener al menos 3 caracteres." }),
  quote: z.string().optional(),
  description: z.string().min(10, { message: "La descripción es muy corta." }),
  imageUrl: z.string().url({ message: "Por favor, introduce una URL de imagen válida." }),
  videoUrl: z.string().url({ message: "Por favor, introduce una URL de vídeo válida." }).optional().or(z.literal('')),
  prepTime: z.string().min(1, { message: "El tiempo de preparación es obligatorio." }),
  difficulty: z.string().min(1, { message: "La dificultad es obligatoria." }),
  servings: z.string().min(1, { message: "Las porciones son obligatorias." }),
  categories: z.string().min(3, { message: "Añade al menos una categoría." }),
  tags: z.string().min(3, { message: "Añade al menos una etiqueta." }),
  ingredients: z.array(z.object({ value: z.string().min(1, { message: "El ingrediente no puede estar vacío." }) })),
  steps: z.array(z.object({ value: z.string().min(10, { message: "El paso debe tener al menos 10 caracteres." }) })),
  natiTip: z.string().optional(),
  variations: z.string().optional(),
});

type RecipeFormValues = z.infer<typeof recipeFormSchema>;

const defaultValues: Partial<RecipeFormValues> = {
  ingredients: [{ value: "" }],
  steps: [{ value: "" }],
};

export default function AddRecipePage() {
  const { toast } = useToast();
  const form = useForm<RecipeFormValues>({
    resolver: zodResolver(recipeFormSchema),
    defaultValues,
    mode: "onChange",
  });

  const { fields: ingredientFields, append: appendIngredient, remove: removeIngredient } = useFieldArray({
    name: "ingredients",
    control: form.control,
  });

  const { fields: stepFields, append: appendStep, remove: removeStep } = useFieldArray({
    name: "steps",
    control: form.control,
  });

  function onSubmit(data: RecipeFormValues) {
    toast({
      title: "¡Receta (casi) enviada!",
      description: (
        <pre className="mt-2 w-[340px] rounded-md bg-slate-950 p-4">
          <code className="text-white">{JSON.stringify(data, null, 2)}</code>
        </pre>
      ),
    });
  }

  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">Añadir Nueva Receta</h1>
      <Card className="w-full shadow-lg rounded-2xl">
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
            <CardHeader>
                <div className="flex items-center gap-4">
                    <PlusCircle className="w-8 h-8 text-primary" />
                    <CardTitle className="text-2xl">Crea tu propia receta</CardTitle>
                </div>
                <CardDescription>
                    Rellena el formulario para añadir una nueva receta a tu colección personal.
                </CardDescription>
            </CardHeader>

            <CardContent className="space-y-8">
              {/* Basic Info */}
              <div className="space-y-4 p-6 rounded-2xl border">
                 <h3 className="text-lg font-semibold">Información Básica</h3>
                <FormField
                  control={form.control}
                  name="title"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Título de la receta</FormLabel>
                      <FormControl>
                        <Input placeholder="Ej: Tosta de Pollo Espectacular" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="quote"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Cita o Frase Inicial (Opcional)</FormLabel>
                      <FormControl>
                        <Input placeholder="Ej: 'La vida es corta, relame el plato.'" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="description"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Descripción corta y apetitosa</FormLabel>
                      <FormControl>
                        <Textarea placeholder="Describe tu receta con un toque de chispa..." {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                 <FormField
                  control={form.control}
                  name="imageUrl"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>URL de la Imagen Principal</FormLabel>
                      <FormControl>
                        <Input placeholder="https://ejemplo.com/imagen-destacada.jpg" {...field} />
                      </FormControl>
                      <FormDescription>Pega aquí el enlace a la foto principal de la receta.</FormDescription>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="videoUrl"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>URL del Vídeo de YouTube (Opcional)</FormLabel>
                      <FormControl>
                        <Input placeholder="https://youtube.com/watch?v=..." {...field} />
                      </FormControl>
                      <FormDescription>Si tienes un vídeo para esta receta, pega aquí el enlace.</FormDescription>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <div className="grid md:grid-cols-3 gap-4">
                    <FormField control={form.control} name="prepTime" render={({ field }) => ( <FormItem><FormLabel>Tiempo</FormLabel><FormControl><Input placeholder="Ej: 30 min" {...field} /></FormControl><FormMessage /></FormItem> )} />
                    <FormField control={form.control} name="difficulty" render={({ field }) => ( <FormItem><FormLabel>Dificultad</FormLabel><FormControl><Input placeholder="Ej: Fácil" {...field} /></FormControl><FormMessage /></FormItem> )} />
                    <FormField control={form.control} name="servings" render={({ field }) => ( <FormItem><FormLabel>Porciones</FormLabel><FormControl><Input placeholder="Ej: 4 personas" {...field} /></FormControl><FormMessage /></FormItem> )} />
                </div>
                 <FormField
                  control={form.control}
                  name="categories"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Categorías</FormLabel>
                      <FormControl>
                        <Input placeholder="Almuerzo, Cena, Rápido..." {...field} />
                      </FormControl>
                       <FormDescription>Separa las categorías por comas. Ej: Almuerzo, Cena</FormDescription>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                 <FormField
                  control={form.control}
                  name="tags"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Etiquetas</FormLabel>
                      <FormControl>
                        <Input placeholder="Pollo, Tosta, Sandwich, Fácil..." {...field} />
                      </FormControl>
                       <FormDescription>Separa las etiquetas por comas.</FormDescription>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>

              <Separator />

              {/* Ingredients */}
              <div className="space-y-4 p-6 rounded-2xl border">
                 <h3 className="text-lg font-semibold">Ingredientes</h3>
                {ingredientFields.map((field, index) => (
                  <FormField
                    control={form.control}
                    key={field.id}
                    name={`ingredients.${index}.value`}
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className={cn(index !== 0 && "sr-only")}>Ingredientes</FormLabel>
                        <div className="flex items-center gap-2">
                          <FormControl>
                            <Input {...field} placeholder={`Ingrediente ${index + 1}`}/>
                          </FormControl>
                          <Button type="button" variant="outline" size="icon" onClick={() => removeIngredient(index)} disabled={ingredientFields.length <= 1}>
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                ))}
                <Button type="button" variant="outline" size="sm" onClick={() => appendIngredient({ value: "" })}>
                  <PlusCircle className="mr-2 h-4 w-4" />
                  Añadir Ingrediente
                </Button>
              </div>

              <Separator />

              {/* Steps */}
              <div className="space-y-4 p-6 rounded-2xl border">
                <h3 className="text-lg font-semibold">Paso a paso</h3>
                {stepFields.map((field, index) => (
                  <FormField
                    control={form.control}
                    key={field.id}
                    name={`steps.${index}.value`}
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Paso {index + 1}</FormLabel>
                         <div className="flex items-start gap-2">
                            <FormControl>
                                <Textarea placeholder="Describe el paso con todo detalle..." {...field} />
                            </FormControl>
                             <Button type="button" variant="outline" size="icon" onClick={() => removeStep(index)} disabled={stepFields.length <= 1}>
                                <Trash2 className="h-4 w-4" />
                            </Button>
                        </div>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                ))}
                <Button type="button" variant="outline" size="sm" onClick={() => appendStep({ value: "" })}>
                  <PlusCircle className="mr-2 h-4 w-4" />
                  Añadir Paso
                </Button>
              </div>
              
              <Separator />

              {/* Extra Info */}
              <div className="space-y-4 p-6 rounded-2xl border">
                 <h3 className="text-lg font-semibold">Contenido Extra de Nati</h3>
                 <FormField
                  control={form.control}
                  name="natiTip"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Truquito de Nati (Opcional)</FormLabel>
                      <FormControl>
                        <Textarea placeholder="Añade tu truco estrella para esta receta..." {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                 <FormField
                  control={form.control}
                  name="variations"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Variaciones (Opcional)</FormLabel>
                      <FormControl>
                        <Textarea placeholder="Ofrece algunas variaciones sobre la receta original..." {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>

               <div className="flex justify-end pt-8">
                 <Button type="submit" size="lg">
                    <Send className="mr-2 h-4 w-4" />
                    Guardar Receta
                </Button>
              </div>

            </CardContent>
          </form>
        </Form>
      </Card>
    </div>
  );
}
