
export interface Recipe {
  id: string;
  title: string;
  description: string;
  image: string;
  tags?: string[];
  href: string;
  dataAiHint?: string;
}

export const allRecipes: Recipe[] = [
    { 
        id: 'pechugas-de-pollo-jugosas-al-horno', 
        title: "Pechugas de pollo jugosas al horno", 
        image: "https://natirecetascaseras.wordpress.com/wp-content/uploads/2025/08/pechugas-de-pollo-jugosas-al-horno-faciles-y-rapidas-de-nati-2.jpg", 
        description: "El truco para que nunca más te queden secas.", 
        dataAiHint: "baked chicken breast", 
        href: "/recipes/pechugas-de-pollo-jugosas-al-horno",
        tags: ["Pollo", "Horno", "Saludable"],
    },
    { 
        id: 'tosta-de-pollo-a-limon', 
        title: "Tosta de pollo a limón", 
        image: "https://natirecetascaseras.wordpress.com/wp-content/uploads/2025/08/tosta-de-pollo-a-limon-con-aglio-e-limonesina-salvaje-y-rucula-rebelde.jpg", 
        description: "La cena que te salva la vida.", 
        dataAiHint: "lemon chicken toast", 
        href: "/recipes/tosta-de-pollo-a-limon",
        tags: ["Pollo", "Cena", "Fácil"],
    },
    { 
        id: 'pollo-caprese-de-supermercado', 
        title: "Pollo Caprese de Supermercado", 
        image: "https://natirecetascaseras.wordpress.com/wp-content/uploads/2025/08/ollo-caprese-de-supermercado-e28093-facil-jugoso-y-con-estilo-nati-1.jpg", 
        description: "El clásico italiano, ahora sin complicaciones.", 
        dataAiHint: "chicken caprese", 
        href: "/recipes/pollo-caprese-de-supermercado",
        tags: ["Pollo", "Italiana", "Fácil"],
    },
    { 
        id: 'ensalada-cesar-con-pollo-crujiente', 
        title: "Ensalada César con pollo crujiente", 
        image: "https://placehold.co/400x300.png", 
        description: "Un clásico que nunca falla.", 
        dataAiHint: "chicken caesar salad", 
        href: "#",
        tags: ["Ensalada", "Pollo", "Clásico"],
    },
    { 
        id: 'tacos-de-carnitas', 
        title: "Tacos de carnitas", 
        image: "https://placehold.co/400x300.png", 
        description: "Sabor a México en tu cocina.", 
        dataAiHint: "carnitas tacos", 
        href: "#",
        tags: ["Tacos", "Cerdo", "Mexicana"],
    },
    { 
        id: 'cafe-dalgona', 
        title: "Café Dalgona", 
        image: "https://placehold.co/400x300.png", 
        description: "El café que revolucionó internet.", 
        dataAiHint: "dalgona coffee", 
        href: "#",
        tags: ["Bebida", "Café", "Viral"],
    },
    { 
        id: 'cloud-bread', 
        title: "Cloud Bread", 
        image: "https://placehold.co/400x300.png", 
        description: "El pan más esponjoso que has probado.", 
        dataAiHint: "cloud bread", 
        href: "#",
        tags: ["Pan", "Sin gluten", "Viral"],
    },
    { 
        id: 'tarta-de-queso-la-vina', 
        title: "Tarta de queso La Viña", 
        image: "https://placehold.co/400x300.png", 
        description: "Cremosa, fácil y deliciosa.", 
        dataAiHint: "basque cheesecake", 
        href: "#",
        tags: ["Postre", "Tarta", "Queso"],
    },
    { 
        id: 'mug-cake-de-chocolate', 
        title: "Mug-cake de chocolate", 
        image: "https://placehold.co/400x300.png", 
        description: "Tu postre en 2 minutos.", 
        dataAiHint: "chocolate mug cake", 
        href: "#",
        tags: ["Postre", "Chocolate", "Rápido"],
    },
    { 
        id: 'brownies-de-aguacate', 
        title: "Brownies de aguacate", 
        image: "https://placehold.co/400x300.png", 
        description: "El postre saludable que te sorprenderá.", 
        dataAiHint: "avocado brownies", 
        href: "#",
        tags: ["Postre", "Saludable", "Vegano"],
    },
];
