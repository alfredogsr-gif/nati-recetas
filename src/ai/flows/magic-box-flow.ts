
'use server';
/**
 * @fileOverview Un agente de IA que sugiere recetas basadas en una lista de ingredientes.
 *
 * - getMagicBoxSuggestions - Una función que genera sugerencias de recetas.
 * - MagicBoxInput - El tipo de entrada para la función getMagicBoxSuggestions.
 * - MagicBoxOutput - El tipo de retorno para la función getMagicBoxSuggestions.
 */

import { ai } from '@/ai/genkit';
import { z } from 'zod';
import { allRecipes } from '@/lib/recipes';

const MagicBoxInputSchema = z.object({
  ingredients: z.array(z.string()).describe('La lista de ingredientes que el usuario tiene en su nevera.'),
});
export type MagicBoxInput = z.infer<typeof MagicBoxInputSchema>;

const MagicBoxOutputSchema = z.object({
  recipeIdeas: z.array(z.object({
    title: z.string().describe('Un nombre de receta creativo y apetitoso.'),
    description: z.string().describe('Una breve descripción de la idea de la receta, con un tono cercano y divertido.'),
    missingIngredients: z.array(z.string()).describe('Una lista de ingredientes clave que podrían faltar para completar la receta.'),
    similarRecipeId: z.string().optional().describe('El ID de una receta existente de la lista que sea muy similar a la idea generada.'),
  })).describe('Una lista de 2 a 3 ideas de recetas basadas en los ingredientes proporcionados.'),
});
export type MagicBoxOutput = z.infer<typeof MagicBoxOutputSchema>;

export async function getMagicBoxSuggestions(input: MagicBoxInput): Promise<MagicBoxOutput> {
  return magicBoxFlow(input);
}

const magicBoxPrompt = ai.definePrompt({
  name: 'magicBoxPrompt',
  input: { schema: MagicBoxInputSchema },
  output: { schema: MagicBoxOutputSchema },
  prompt: `
    Eres Nati, una chef experta, creativa y con mucha chispa, especializada en cocina casera. Tu misión es ayudar a un usuario a cocinar algo delicioso con lo que tiene en la nevera.

    El usuario te ha dado la siguiente lista de ingredientes:
    {{#each ingredients}}
    - {{{this}}}
    {{/each}}

    Basándote en esta lista, genera 2 o 3 ideas de recetas originales y apetitosas. Para cada idea:
    1.  Crea un 'title' (título) atractivo y divertido.
    2.  Escribe una 'description' (descripción) corta que explique el plato con tu estilo cercano y entusiasta.
    3.  Identifica una lista de 'missingIngredients' (ingredientes que faltan), es decir, ingredientes comunes que probablemente el usuario no tenga y que mejorarían mucho el plato. No incluyas obviedades como aceite, sal o pimienta. Sé concisa y sugiere 2-3 ingredientes clave como máximo.
    4.  Analiza esta lista de recetas existentes y si alguna de tus ideas es MUY similar a una de ellas, incluye su 'id' en el campo 'similarRecipeId'. Si no hay ninguna muy parecida, no incluyas este campo.

    Lista de recetas existentes para referencia:
    {{#each recipes}}
    - id: {{this.id}}
      title: {{this.title}}
      description: {{this.description}}
    {{/each}}
    
    Sé creativa y práctica. ¡Inspira al usuario a cocinar algo increíble con lo que ya tiene!
  `,
});

const magicBoxFlow = ai.defineFlow(
  {
    name: 'magicBoxFlow',
    inputSchema: MagicBoxInputSchema,
    outputSchema: MagicBoxOutputSchema,
  },
  async (input) => {
    const { output } = await magicBoxPrompt(
      { ...input },
      {
        context: {
          recipes: allRecipes.map(r => ({id: r.id, title: r.title, description: r.description }))
        }
      }
    );
    if (!output) {
      throw new Error('La IA no pudo generar sugerencias. Inténtalo de nuevo.');
    }
    return output;
  }
);
