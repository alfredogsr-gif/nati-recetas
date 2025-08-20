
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
}

export const allRecipes: Recipe[] = [
    { 
        id: 'pechugas-de-pollo-jugosas-al-horno', 
        title: "Pechugas de pollo jugosas al horno", 
        description: "El truco definitivo para que el pollo al horno nunca más te quede seco. Con esta técnica, conseguirás un resultado tierno por dentro y dorado por fuera, ¡prometido!",
        image: "https://natirecetascaseras.wordpress.com/wp-content/uploads/2025/08/pechugas-de-pollo-jugosas-al-horno-faciles-y-rapidas-de-nati-2.jpg", 
        tags: ["Pollo", "Horno", "Saludable", "Fácil", "Plato principal"],
        ingredients: [
          "4 pechugas de pollo (de unos 150g cada una)",
          "2 cucharadas de aceite de oliva virgen extra",
          "1 cucharadita de sal",
          "1/2 cucharadita de pimienta negra recién molida",
          "1 cucharadita de pimentón dulce (o picante, si te va la marcha)",
          "1 cucharadita de ajo en polvo",
          "1 cucharadita de cebolla en polvo",
          "1 cucharadita de orégano seco"
        ],
        steps: [
          "Precalienta el horno a 220°C. ¡Que esté bien caliente cuando entre el pollo!",
          "En un bol pequeño, mezcla todas las especias: la sal, la pimienta, el pimentón, el ajo en polvo, la cebolla en polvo y el orégano. Este es tu mejunje mágico.",
          "Seca bien las pechugas de pollo con papel de cocina. Este paso es clave para que se doren bien.",
          "Unta las pechugas con el aceite de oliva por todos lados. No seas tímida.",
          "Ahora, reboza cada pechuga con la mezcla de especias. Que queden bien cubiertas, como si no hubiera un mañana.",
          "Coloca las pechugas en una bandeja de horno, dejando espacio entre ellas para que se cocinen de manera uniforme.",
          "Hornea durante 15-20 minutos. El tiempo exacto depende del grosor, pero el truco es no pasarse.",
          "Saca el pollo del horno y, MUY IMPORTANTE, déjalo reposar 5-10 minutos antes de cortarlo. Esto hace que los jugos se redistribuyan y quede súper tierno."
        ],
        natiTip: "El verdadero secreto está en el golpe de calor inicial y en no cocinar el pollo de más. Si tienes un termómetro de cocina, la temperatura interna debe llegar a 74°C. ¡Así nunca falla!",
        accompanimentSuggestions: [
          { text: "Puré de patatas cremoso", href: "#"},
          { text: "Verduras asadas", href: "#"},
          { text: "Ensalada fresca con vinagreta de limón", href: "#"},
        ],
        relatedRecipes: [
           {
            id: 'tosta-de-pollo-a-limon',
            title: "Tosta de pollo a limón",
            image: "https://natirecetascaseras.wordpress.com/wp-content/uploads/2025/08/tosta-de-pollo-a-limon-con-aglio-e-limonesina-salvaje-y-rucula-rebelde.jpg",
            href: "/recipes/tosta-de-pollo-a-limon",
          },
          {
            id: 'pollo-caprese-de-supermercado',
            title: "Pollo Caprese de Supermercado",
            image: "https://natirecetascaseras.wordpress.com/wp-content/uploads/2025/08/ollo-caprese-de-supermercado-e28093-facil-jugoso-y-con-estilo-nati-1.jpg",
            href: "/recipes/pollo-caprese-de-supermercado",
          }
        ],
        prepTime: "25 min",
        difficulty: "Fácil",
        servings: "4 personas",
        dataAiHint: "baked chicken breast", 
        href: "/recipes/pechugas-de-pollo-jugosas-al-horno",
    },
    { 
        id: 'tosta-de-pollo-a-limon', 
        title: "Tosta de pollo a limón con aglio e limonesina salvaje y rúcula rebelde", 
        quote: "“La tosta que te salva la cena con sabor, garra y un puntito ácido que despierta.” 🍋🔥",
        description: "Hoy te traigo una tosta de pollo a limón con aglio e limonesina salvaje y rúcula rebelde, una receta tan fácil que hasta tu vecino que no sabe freír un huevo puede hacerse una. Los ingredientes, te los pongo claritos: seguro que tienes casi todo en casa y si no, pues te bajas al súper (el verde, el azul, el que te pille) y listo. No me hagas un drama, que esta receta viene a salvarte la cena sin complicaciones ni historias.",
        image: "https://natirecetascaseras.wordpress.com/wp-content/uploads/2025/08/tosta-de-pollo-a-limon-con-aglio-e-limonesina-salvaje-y-rucula-rebelde.jpg", 
        tags: ["Pollo", "Tosta", "Sandwich", "Cena", "Almuerzo", "Fácil"],
        ingredients: [
          "Pechuga de pollo, la heroína de esta tosta, jugosa y sin complicaciones.",
          "Pan de barra del panadero de confianza (¡no de gasolinera!).",
          "Una lima fresca para la chispa de alegría.",
          "Ajo, con garra pero sin drama.",
          "Mayonesa para el alioli con aglio e limonesina salvaje.",
          "Rúcula rebelde, para ese puntito verde y picante."
        ],
        steps: [
          "Corta la pechuga de pollo en tiras gruesas, que se note que no estás haciendo un puzzle.",
          "Corta el pan en rebanadas que aguanten el peso y tuéstalas hasta que crujan y suenen a gloria.",
          "Prepara tu “aglio e limonesina salvaje”: machaca el ajo bien, mezcla con mayonesa y añade zumo de lima fresca, salpimienta al gusto. ¡Alioli con garra!",
          "Unta ese alioli sin miedo sobre el pan tostado. ¡Sé generosa!",
          "Pon las tiras de pollo encima, sin timidez ni miramientos.",
          "Corona con la rúcula rebelde para el toque picante y fresco.",
          "Si te apetece, dale un chorrito de aceite de oliva virgen extra y pimienta negra recién molida para rematar la faena."
        ],
        natiTip: "El secreto de este alioli “aglio e limonesina salvaje” está en usar ajo machacado a mano, no triturado a lo loco, y ese chute de lima fresca que le da un ácido limpio y potente.",
        variations: [
          "Si quieres más frescura, añade unas hojas de menta fresca junto con la rúcula.",
          "Para un toque crujiente, pon unas almendras laminadas tostadas por encima.",
          "Cambia la pechuga por pollo asado que tengas de restos para un sabor más casero y jugoso.",
          "Si te gusta el picante, un poco de chile en polvo o unas gotas de tabasco en el alioli le dan un puntazo rebelde."
        ],
        accompanimentSuggestions: [
          { text: "Patatas gajo al horno", href: "#"},
          { text: "Una cerveza bien fría", href: "#"},
          { text: "Ensalada de col", href: "#"},
        ],
        relatedRecipes: [
           {
            id: 'pollo-caprese-de-supermercado',
            title: "Pollo Caprese de Supermercado",
            image: "https://natirecetascaseras.wordpress.com/wp-content/uploads/2025/08/ollo-caprese-de-supermercado-e28093-facil-jugoso-y-con-estilo-nati-1.jpg",
            href: "/recipes/pollo-caprese-de-supermercado",
          },
          {
            id: 'pechugas-de-pollo-jugosas-al-horno',
            title: "Pechugas de pollo jugosas al horno",
            image: "https://natirecetascaseras.wordpress.com/wp-content/uploads/2025/08/pechugas-de-pollo-jugosas-al-horno-faciles-y-rapidas-de-nati-2.jpg",
            href: "/recipes/pechugas-de-pollo-jugosas-al-horno",
          }
        ],
        prepTime: "20 min",
        difficulty: "Fácil",
        servings: "2 personas",
        dataAiHint: "lemon chicken toast", 
        href: "/recipes/tosta-de-pollo-a-limon",
    },
    { 
        id: 'pollo-caprese-de-supermercado', 
        title: "Pollo Caprese de Supermercado", 
        description: "El clásico italiano, ahora sin complicaciones y con todo el sabor que te hace decir ‘wow’ en el primer bocado.",
        image: "https://natirecetascaseras.wordpress.com/wp-content/uploads/2025/08/ollo-caprese-de-supermercado-e28093-facil-jugoso-y-con-estilo-nati-1.jpg", 
        image2: "https://natirecetascaseras.wordpress.com/wp-content/uploads/2025/08/ollo-caprese-de-supermercado-e28093-facil-jugoso-y-con-estilo-nati.jpg",
        tags: ["Pollo", "Cocina Italiana", "Plato principal", "Fácil", "Cena Rápida"],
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
        relatedRecipes: [
          {
            id: 'tosta-de-pollo-a-limon',
            title: "Tosta de pollo a limón",
            image: "https://natirecetascaseras.wordpress.com/wp-content/uploads/2025/08/tosta-de-pollo-a-limon-con-aglio-e-limonesina-salvaje-y-rucula-rebelde.jpg",
            href: "/recipes/tosta-de-pollo-a-limon",
          },
          {
            id: 'pechugas-de-pollo-jugosas-al-horno',
            title: "Pechugas de pollo jugosas al horno",
            image: "https://natirecetascaseras.wordpress.com/wp-content/uploads/2025/08/pechugas-de-pollo-jugosas-al-horno-faciles-y-rapidas-de-nati-2.jpg",
            href: "/recipes/pechugas-de-pollo-jugosas-al-horno",
          }
        ],
        prepTime: "30 min",
        difficulty: "Fácil",
        servings: "4 personas",
        dataAiHint: "chicken caprese", 
        href: "/recipes/pollo-caprese-de-supermercado",
    },
    { 
        id: 'ensalada-cesar-con-pollo-crujiente', 
        title: "Ensalada César con pollo crujiente", 
        image: "https://placehold.co/400x300.png", 
        description: "Un clásico que nunca falla.", 
        dataAiHint: "chicken caesar salad", 
        href: "/recipes/ensalada-cesar-con-pollo-crujiente",
        tags: ["Ensalada", "Pollo", "Clásico"],
        ingredients: [],
        steps: [],
    },
    { 
        id: 'tacos-de-carnitas', 
        title: "Tacos de carnitas", 
        image: "https://placehold.co/400x300.png", 
        description: "Sabor a México en tu cocina.", 
        dataAiHint: "carnitas tacos", 
        href: "/recipes/tacos-de-carnitas",
        tags: ["Tacos", "Cerdo", "Mexicana"],
        ingredients: [],
        steps: [],
    },
    { 
        id: 'cafe-dalgona', 
        title: "Café Dalgona", 
        image: "https://placehold.co/400x300.png", 
        description: "El café que revolucionó internet.", 
        dataAiHint: "dalgona coffee", 
        href: "/recipes/cafe-dalgona",
        tags: ["Bebida", "Café", "Viral"],
        ingredients: [],
        steps: [],
    },
    { 
        id: 'cloud-bread', 
        title: "Cloud Bread", 
        image: "https://placehold.co/400x300.png", 
        description: "El pan más esponjoso que has probado.", 
        dataAiHint: "cloud bread", 
        href: "/recipes/cloud-bread",
        tags: ["Pan", "Sin gluten", "Viral"],
        ingredients: [],
        steps: [],
    },
    { 
        id: 'tarta-de-queso-la-vina', 
        title: "Tarta de queso La Viña", 
        image: "https://placehold.co/400x300.png", 
        description: "Cremosa, fácil y deliciosa.", 
        dataAiHint: "basque cheesecake", 
        href: "/recipes/tarta-de-queso-la-vina",
        tags: ["Postre", "Tarta", "Queso"],
        ingredients: [],
        steps: [],
    },
    { 
        id: 'mug-cake-de-chocolate', 
        title: "Mug-cake de chocolate", 
        image: "https://placehold.co/400x300.png", 
        description: "Tu postre en 2 minutos.", 
        dataAiHint: "chocolate mug cake", 
        href: "/recipes/mug-cake-de-chocolate",
        tags: ["Postre", "Chocolate", "Rápido"],
        ingredients: [],
        steps: [],
    },
    { 
        id: 'brownies-de-aguacate', 
        title: "Brownies de aguacate", 
        image: "https://placehold.co/400x300.png", 
        description: "El postre saludable que te sorprenderá.", 
        dataAiHint: "avocado brownies", 
        href: "/recipes/brownies-de-aguacate",
        tags: ["Postre", "Saludable", "Vegano"],
        ingredients: [],
        steps: [],
    },
];
