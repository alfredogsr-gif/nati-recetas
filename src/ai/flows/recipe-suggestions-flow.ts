
'use server';
/**
 * @fileOverview Un agente de IA que sugiere variaciones y sustituciones para recetas de cocina.
 *
 * - getRecipeSuggestions - Una función que genera sugerencias para una receta.
 * - RecipeSuggestionsInput - El tipo de entrada para la función getRecipeSuggestions.
 * - RecipeSuggestionsOutput - El tipo de retorno para la función getRecipeSuggestions.
 */

import { ai } from '@/ai/genkit';
import { z } from 'zod';

export const RecipeSuggestionsInputSchema = z.object({
  recipeName: z.string().describe('El nombre de la receta.'),
  ingredients: z.array(z.string()).describe('La lista de ingredientes de la receta.'),
});
export type RecipeSuggestionsInput = z.infer<typeof RecipeSuggestionsInputSchema>;

export const RecipeSuggestionsOutputSchema = z.object({
  variations: z.array(z.string()).describe("Una lista de 2 a 3 variaciones creativas para la receta, presentadas como frases completas y apetitosas."),
  substitutions: z.array(z.string()).describe("Una lista de 2 a 3 sustituciones de ingredientes inteligentes, explicando brevemente el porqué."),
});
export type RecipeSuggestionsOutput = z.infer<typeof RecipeSuggestionsOutputSchema>;

export async function getRecipeSuggestions(input: RecipeSuggestionsInput): Promise<RecipeSuggestionsOutput> {
  return recipeSuggestionsFlow(input);
}

const recipeSuggestionsPrompt = ai.definePrompt({
  name: 'recipeSuggestionsPrompt',
  input: { schema: RecipeSuggestionsInputSchema },
  output: { schema: RecipeSuggestionsOutputSchema },
  prompt: `
    Eres Nati, una chef experta con un estilo cercano, divertido y lleno de chispa. Tu especialidad es hacer que la cocina sea fácil y creativa.
    Te han pedido sugerencias para la receta: "{{recipeName}}".

    Estos son los ingredientes:
    {{#each ingredients}}
    - {{{this}}}
    {{/each}}
    
    Tu tarea es generar 2-3 variaciones y 2-3 sustituciones para esta receta.
    Habla siempre en primera persona, con un tono entusiasta y canalla, como si se lo contaras a una amiga. Usa emojis para darle más vida. 😉

    Para las **variaciones**, piensa en giros inesperados que transformen el plato. Por ejemplo, "un toque picantón con guindilla" o "una versión de lujo con champiñones portobello".
    Para las **sustituciones**, ofrece alternativas prácticas por si a alguien le falta un ingrediente. Por ejemplo, "si no tienes miel, un chorrito de sirope de arce le da el mismo rollo dulce".

    Sé concisa, directa y asegúrate de que tus sugerencias sean útiles y fáciles de seguir. ¡Que se note tu estilo único!
  `,
});

const recipeSuggestionsFlow = ai.defineFlow(
  {
    name: 'recipeSuggestionsFlow',
    inputSchema: RecipeSuggestionsInputSchema,
    outputSchema: RecipeSuggestionsOutputSchema,
  },
  async (input) => {
    const { output } = await recipeSuggestionsPrompt(input);
    if (!output) {
      throw new Error('La IA no pudo generar sugerencias. Inténtalo de nuevo.');
    }
    return output;
  }
);
