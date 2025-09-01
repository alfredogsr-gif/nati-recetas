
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
import { allRecipes } from '@/lib/recipes';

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
  input: { schema: z.object({
      query: RecipeSearchInputSchema.shape.query,
      recipes: z.any(),
  }) },
  output: { schema: RecipeSearchOutputSchema },
  prompt: `
    Eres un asistente de búsqueda experto para una app de recetas de cocina. Tu tarea es encontrar las recetas más relevantes para la consulta de un usuario, incluso si la consulta contiene errores tipográficos o gramaticales.

    Consulta del usuario: "{{query}}"

    Lista de recetas disponibles para analizar:
    {{#each recipes}}
    - id: {{this.id}}
      title: {{this.title}}
      description: {{this.description}}
      tags: {{#if this.tags}}{{#each this.tags}}{{{this}}}{{#unless @last}}, {{/unless}}{{/each}}{{/if}}
      ingredients: {{#if this.ingredients}}{{#each this.ingredients}}{{{this}}}{{#unless @last}}, {{/unless}}{{/each}}{{/if}}
    {{/each}}
    
    Analiza la consulta del usuario y compárala con los títulos, descripciones, **tags** e **ingredientes** de las recetas disponibles. Devuelve una lista de las recetas más relevantes. Para cada resultado, proporciona su 'id', 'title' y una puntuación de 'relevance' de 0 a 1 (donde 1 es una coincidencia perfecta). Sé flexible con las erratas. Por ejemplo, si el usuario busca "torta de qeso", deberías encontrar "Tarta de queso La Viña".
    Si no encuentras nada relevante, devuelve una lista vacía.
  `,
});


const normalizeString = (str: string) => {
    return str
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "");
};


const recipeSearchFlow = ai.defineFlow(
  {
    name: 'recipeSearchFlow',
    inputSchema: RecipeSearchInputSchema,
    outputSchema: RecipeSearchOutputSchema,
  },
  async (input) => {
    const normalizedQuery = normalizeString(input.query);

    // 1. Pre-filtrado por título para asegurar coincidencias directas
    const directMatches = allRecipes.filter(recipe => 
        normalizeString(recipe.title).includes(normalizedQuery)
    );
    
    // 2. Usar la IA para una búsqueda más amplia y semántica
    const { output } = await recipeSearchPrompt({
      query: input.query,
      recipes: allRecipes.map(r => ({id: r.id, title: r.title, description: r.description, tags: r.tags, ingredients: r.ingredients}))
    });

    if (!output) {
      return { results: [] };
    }
    
    // 3. Combinar y eliminar duplicados
    const combinedResults = [...output.results];
    directMatches.forEach(directMatch => {
        if (!combinedResults.some(r => r.id === directMatch.id)) {
            combinedResults.push({ id: directMatch.id, title: directMatch.title, relevance: 1.0 });
        }
    });

    // 4. Filtrar y ordenar
    const finalResults = combinedResults
      .filter(r => r.relevance > 0.5)
      .sort((a, b) => b.relevance - a.relevance);
      
    // Eliminar duplicados de nuevo por si acaso, quedándonos con el de mayor relevancia
    const uniqueResults: RecipeSearchOutput['results'] = [];
    const seenIds = new Set();
    for (const result of finalResults) {
        if (!seenIds.has(result.id)) {
            uniqueResults.push(result);
            seenIds.add(result.id);
        }
    }

    return { results: uniqueResults };
  }
);
