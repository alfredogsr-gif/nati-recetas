
export interface Recipe {
  id: string;
  title: string;
  quote?: string;
  description: string;
  image: string;
  image2?: string;
  tags?: string[];
  ingredients: string[];
  steps: string[];
  natiTip?: string;
  variations?: string[];
  accompanimentSuggestions?: { text: string; href: string; }[];
  relatedRecipes?: Omit<Recipe, 'description' | 'tags' | 'href'>[];
  prepTime?: string;
  difficulty?: string;
  servings?: string;
  href: string;
  dataAiHint?: string;
  publishedAt: string; // ISO 8601 format: YYYY-MM-DD
}

export const allRecipes: Recipe[] = [
    { 
        id: 'pollo-caprese-de-supermercado', 
        title: "Pollo Caprese de Supermercado", 
        description: "El clásico italiano, ahora sin complicaciones y con todo el sabor que te hace decir ‘wow’ en el primer bocado.",
        image: "https://natirecetascaseras.wordpress.com/wp-content/uploads/2025/08/ollo-caprese-de-supermercado-e28093-facil-jugoso-y-con-estilo-nati-1.jpg", 
        image2: "https://natirecetascaseras.wordpress.com/wp-content/uploads/2025/08/ollo-caprese-de-supermercado-e28093-facil-jugoso-y-con-estilo-nati.jpg",
        tags: ["Pollo", "Comidas", "Cenas", "Fácil"],
        ingredients: [
          "4 pechugas de pollo (puedes pedirlas limpias en el súper)",
          "250 g de tomates cherry (fáciles, frescos o en cajita)",
          "200 g de mozzarella fresca (bolitas o bloque que cortas tú)",
          "2 cucharadas de aceite de oliva virgen extra",
          "2 dientes de ajo (o un poquito de ajo en polvo si no quieres pelarlos)",
          "Un puñado de hojas de albahaca fresca (o el bote de hojas que venden ya listas)",
          "Sal y pimienta al gusto",
          "50 ml de vinagre balsámico (el del supermercado va perfecto)",
          "1 cucharadita de miel (la que tengas a mano)"
        ],
        steps: [
          "Prepara el pollo: Salpimienta las pechugas y míralas con orgullo. Este es tu lienzo, ¡así que dale amor!",
          "Dora el pollo: En una sartén grande con aceite de oliva caliente, dora las pechugas 2-3 minutos por cada lado. No busques dorado perfecto, solo ese toque que dice “aquí empieza la magia”. Retira y reserva.",
          "Los tomates se ponen guapos: En la misma sartén, añade los tomates cherry y el ajo. Cocina 3-4 minutos, que se ablanden pero sigan firmes, como una fiesta en la sartén.",
          "Hora del montaje: Pon el pollo en una bandeja de horno. Cubre con tomates cherry, mozzarella y hojas de albahaca. Mira qué colorido, parece una obra de arte rápida.",
          "Balsámico y miel: Mezcla el vinagre balsámico con la miel y échalo por encima, sin miedo. Esto es lo que hace que tu cocina huela a gloria.",
          "Horno mágico: Hornea 10-12 minutos a 200°C. La mozzarella debe fundirse y dorarse un poquito. Tu pollo va a estar jugoso y el aroma… uff, ¡caprese total!",
          "Servir y flipar: Saca del horno, añade unas hojas de albahaca extra y un chorrito más de balsámico si quieres. Pan a mano y a disfrutar sin filtros."
        ],
        natiTip: "Si quieres un extra canalla, añade unas lonchas de jamón serrano encima antes de hornear. Te lo digo: el aroma es criminal y el sabor… ni te cuento.",
        accompanimentSuggestions: [
          { text: "Pan rústico para mojar", href: "#"},
          { text: "Ensalada verde rápida", href: "#"},
          { text: "Arroz o quinoa", href: "#"},
        ],
        relatedRecipes: [],
        prepTime: "30 min",
        difficulty: "Fácil",
        servings: "4 personas",
        dataAiHint: "chicken caprese", 
        href: "/recipes/pollo-caprese-de-supermercado",
        publishedAt: '2024-01-01', // Past date, so it won't show as new
    },
];
