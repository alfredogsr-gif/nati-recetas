
'use server';
/**
 * @fileOverview Un agente de IA que busca recetas basándose en una consulta de lenguaje natural.
 *
 * - searchRecipes - Una función que busca recetas.
 * - RecipeSearchInput - El tipo de entrada para la función searchRecipes.
 * - RecipeSearchOutput - El tipo de retorno para la función searchRecipes.
 */

import { ai } from '@/ai/genkit';
import { z } from 'zod';

const allRecipes = [
    { id: 'pechugas-de-pollo-jugosas-al-horno', title: "Pechugas de pollo jugosas al horno", description: "El truco para que nunca más te queden secas." },
    { id: 'tosta-de-pollo-a-limon', title: "Tosta de pollo a limón", description: "La cena que te salva la vida." },
    { id: 'pollo-caprese-de-supermercado', title: "Pollo Caprese de Supermercado", description: "El clásico italiano, ahora sin complicaciones." },
    { id: 'ensalada-cesar-con-pollo-crujiente', title: "Ensalada César con pollo crujiente", description: "Un clásico que nunca falla." },
    { id: 'tacos-de-carnitas', title: "Tacos de carnitas", description: "Sabor a México en tu cocina." },
    { id: 'cafe-dalgona', title: "Café Dalgona", description: "El café que revolucionó internet." },
    { id: 'cloud-bread', title: "Cloud Bread", description: "El pan más esponjoso que has probado." },
    { id: 'tarta-de-queso-la-vina', title: "Tarta de queso La Viña", description: "Cremosa, fácil y deliciosa." },
    { id: 'mug-cake-de-chocolate', title: "Mug-cake de chocolate", description: "Tu postre en 2 minutos." },
    { id: 'brownies-de-aguacate', title: "Brownies de aguacate", description: "El postre saludable que te sorprenderá." },
];

const RecipeSearchInputSchema = z.object({
  query: z.string().describe('La consulta de búsqueda del usuario. Puede contener erratas o faltas de ortografía.'),
});
export type RecipeSearchInput = z.infer<typeof RecipeSearchInputSchema>;

const RecipeSearchOutputSchema = z.object({
  results: z.array(z.object({
    id: z.string().describe('El identificador único de la receta.'),
    title: z.string().describe('El título de la receta.'),
    relevance: z.number().describe('Un valor de 0 a 1 que indica la relevancia del resultado con la búsqueda original.'),
  })).describe('Una lista de recetas que coinciden con la búsqueda.'),
});
export type RecipeSearchOutput = z.infer<typeof RecipeSearchOutputSchema>;

export async function searchRecipes(input: RecipeSearchInput): Promise<RecipeSearchOutput> {
  return recipeSearchFlow(input);
}

const recipeSearchPrompt = ai.definePrompt({
  name: 'recipeSearchPrompt',
  input: { schema: RecipeSearchInputSchema },
  output: { schema: RecipeSearchOutputSchema },
  prompt: `
    Eres un asistente de búsqueda experto para una app de recetas de cocina. Tu tarea es encontrar las recetas más relevantes para la consulta de un usuario, incluso si la consulta contiene errores tipográficos o gramaticales.

    Consulta del usuario: "{{query}}"

    Lista de recetas disponibles:
    {{#each recipes}}
    - id: {{this.id}}
      title: {{this.title}}
      description: {{this.description}}
    {{/each}}
    
    Analiza la consulta del usuario y compárala con los títulos y descripciones de las recetas disponibles. Devuelve una lista de las recetas más relevantes. Para cada resultado, proporciona su 'id', 'title' y una puntuación de 'relevance' de 0 a 1 (donde 1 es una coincidencia perfecta). Sé flexible con las erratas. Por ejemplo, si el usuario busca "torta de qeso", deberías encontrar "Tarta de queso La Viña".
    Si no encuentras nada relevante, devuelve una lista vacía.
  `,
});

const recipeSearchFlow = ai.defineFlow(
  {
    name: 'recipeSearchFlow',
    inputSchema: RecipeSearchInputSchema,
    outputSchema: RecipeSearchOutputSchema,
  },
  async (input) => {
    const { output } = await recipeSearchPrompt(
        {...input}, 
        {
            context: {
                recipes: allRecipes
            }
        });
    if (!output) {
      return { results: [] };
    }
    // Filtrar resultados con baja relevancia
    output.results = output.results.filter(r => r.relevance > 0.5);
    // Ordenar por relevancia
    output.results.sort((a, b) => b.relevance - a.relevance);
    return output;
  }
);
