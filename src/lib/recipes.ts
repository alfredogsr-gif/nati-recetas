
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
  videoUrl?: string;
}

export const allRecipes: Recipe[] = [
    {
        id: 'craneos-crujientes-halloween',
        title: "Cráneos Crujientes de Halloween: Canapés que Te Miran Desde la Bandeja",
        quote: "En la noche más oscura de Halloween, Nati encontró pequeños cráneos escondidos entre las tostadas y los quesos. Sus ojos vacíos parecían seguir cada movimiento, y una risa macabra resonaba en la cocina. Nadie quiso tocarlos… hasta que Nati decidió probarlos. Cada mordisco era un pequeño susto… y una explosión de sabor.",
        description: "En la noche más oscura de Halloween, Nati encontró pequeños cráneos escondidos entre las tostadas y los quesos. Sus ojos vacíos parecían seguir cada movimiento, y una risa macabra resonaba en la cocina. Nadie quiso tocarlos… hasta que Nati decidió probarlos. Cada mordisco era un pequeño susto… y una explosión de sabor.",
        image: "https://natirecetascaseras.wordpress.com/wp-content/uploads/2025/08/craneos-crujientes-de-halloween-canapes-que-te-miran-desde-la-bandeja.png",
        image2: "https://natirecetascaseras.wordpress.com/wp-content/uploads/2025/08/craneos-crujientes-de-halloween-canapes-que-te-miran-desde-la-bandeja-1.png",
        tags: ["Aperitivos", "Halloween", "Fácil"],
        ingredients: [
            "Mini panecillos o pan de molde (los cráneos que crujen)",
            "Queso crema (la calavera blanquecina 👻)",
            "Salsa de tomate (los charcos de sangre 🩸)",
            "Aceitunas negras (los ojos que te vigilan 👀)",
            "Jamón, pavo o pepperoni (como restos de carne que quedan en el cráneo 😈)",
            "Pimientos rojos o tiras de zanahoria (decoración terrorífica 🍂)"
        ],
        steps: [
            "Corta los panecillos en forma ovalada, simulando cráneos.",
            "Unta queso crema encima como si fueran calaveras recién extraídas del cementerio.",
            "Haz pequeñas marcas con un cuchillo para simular la mandíbula y los dientes.",
            "Coloca aceitunas negras como ojos vacíos que te miran desde la bandeja.",
            "Añade tiras de jamón o pavo en los bordes como restos macabros de carne.",
            "Dibuja charcos de salsa de tomate simulando sangre alrededor.",
            "Decora con pimientos o zanahorias para darle un toque colorido y terrorífico."
        ],
        natiTip: "Si quieres que los cráneos parezcan más auténticos, mete los canapés 2-3 min al horno para que el pan quede crujiente y los “restos” se fijen, haciendo que la bandeja parezca un cementerio miniatura. 💀",
        accompanimentSuggestions: [
            { text: "Salsa barbacoa o kétchup (el líquido que simula sangre del cementerio)", href: "#" },
            { text: "Palitos de apio (huesos de esqueletos acompañando el banquete)", href: "#" }
        ],
        href: "/recipes/craneos-crujientes-halloween",
        dataAiHint: "halloween skulls canapes",
        publishedAt: "2025-08-30"
    },
    {
        id: 'filetes-ternera-salsa-canalla',
        title: "Filetes de Ternera en Salsa Canalla con Patatas ¡Pero No Son los de Mamá!",
        quote: "¿Quién dijo que los filetes de toda la vida tienen que ser aburridos? Aquí te traemos los auténticos filetes, con una salsa tan rica que te hará olvidar esos de mamá",
        description: "Estos filetes de ternera no se parecen en nada a esos de toda la vida. Vienen con una salsa canalla y un toque que ni tú ni tus comensales van a ver venir: mantequilla de ajo y un toque de mostaza Dijon. Si te atreves, el plato va a explotar de sabor.",
        image: "https://natirecetascaseras.wordpress.com/wp-content/uploads/2025/08/filetes-de-ternera-en-salsa-canalla-con-patatas-c2a1pero-no-son-los-de-mama-f09f8dbdefb88ff09f92a5.png",
        image2: "https://natirecetascaseras.wordpress.com/wp-content/uploads/2025/08/filetes-de-ternera-en-salsa-canalla-con-patatas-c2a1pero-no-son-los-de-mama-f09f8dbdefb88ff09f92a5-1.png",
        tags: ["Carnes", "Comidas", "Cenas", "Fácil"],
        ingredients: [
            "4 filetes de ternera de buena calidad",
            "1 cucharada de mantequilla de ajo",
            "1 cucharada de aceite de oliva virgen extra",
            "Sal y pimienta negra al gusto",
            "1 cucharadita de mostaza Dijon",
            "1 ramita de romero fresco",
            "Para la salsa:",
            "1 cebolla morada grande, finamente picada",
            "200 ml de vino tinto",
            "200 ml de caldo de carne",
            "1 cucharadita de azúcar moreno",
            "1 cucharada de salsa de soja",
            "1 cucharada de mantequilla",
            "Pimienta al gusto",
            "Para las patatas:",
            "4 patatas medianas",
            "Aceite de oliva",
            "Sal"
        ],
        steps: [
            "Prepara los filetes: Salpimienta los filetes y úntalos con la mostaza Dijon. Deja reposar unos minutos.",
            "En una sartén grande, calienta el aceite y la mantequilla de ajo. Con el romero fresco, marca los filetes a fuego alto para sellarlos (aprox. 2 minutos por lado). Retira y reserva.",
            "La salsa: En la misma sartén, sofríe la cebolla picada a fuego medio hasta que esté dorada (5-6 minutos).",
            "Vierte el vino tinto y deja que evapore un poco. Añade el caldo de carne y la salsa de soja. Remueve y cocina unos 10 minutos.",
            "Añade el azúcar moreno y pimienta. Cocina hasta que la salsa espese. Incorpora la mantequilla al final para dar suavidad.",
            "Las patatas: Pela y corta las patatas en rodajas o bastones. Fríelas en aceite de oliva hasta que estén doradas y crujientes. Escurre y sala.",
            "Montaje final: Coloca los filetes en los platos, vierte la salsa generosamente por encima y acompaña con las patatas fritas."
        ],
        natiTip: "Si quieres darle más power a la salsa, flambea el vino con un toque de brandy al principio. ¡El toque flamenco nunca falla! Y si te atreves, un toque de queso azul rallado por encima justo antes de servir, le dará un contraste brutal.",
        variations: [
          "Con champiñones: Si quieres darle un toque de restaurante, agrega champiñones salteados a la salsa.",
          "Filetes de pollo: Si eres más de pollo, puedes sustituir los filetes de ternera."
        ],
        accompanimentSuggestions: [
            { text: "Patatas fritas", href: "#"},
            { text: "Puré de patatas", href: "#"},
            { text: "Verduras asadas", href: "#"}
        ],
        href: "/recipes/filetes-ternera-salsa-canalla",
        dataAiHint: "beef steak potatoes",
        publishedAt: "2025-09-01"
    },
    {
        id: 'bizcocho-pina-caramelizada',
        title: "Cómo Hacer un Bizcocho de Piña Caramelizada Perfecto",
        description: "Si anhelas un bizcocho que despierte tus sentidos con su jugosidad y aroma envolvente, esta receta te cautivará por completo. Te guiaré en la creación de un bizcocho de piña, donde trocitos de esta deliciosa fruta se entrelazan en la masa y una espléndida decoración de piña caramelizada se asienta en la superficie, glorificando su apariencia. El resultado es un bizcocho tierno, dulce y rebosante de sabor tropical, ideal para compartir esos momentos especiales que quedarán grabados en el corazón.",
        image: "https://natirecetascaseras.wordpress.com/wp-content/uploads/2025/05/gemini_generated_image_1b8oyw1b8oyw1b8o.jpeg",
        image2: "https://natirecetascaseras.wordpress.com/wp-content/uploads/2025/05/gemini_generated_image_5w81b35w81b35w81.jpeg",
        tags: ["Bizcochos", "Postres", "Fruta", "Piña"],
        ingredients: [
            "250 g de harina de trigo",
            "200 g de azúcar",
            "125 g de mantequilla a temperatura ambiente",
            "3 huevos medianos",
            "150 ml de leche",
            "1 cucharadita de extracto de vainilla",
            "1 sobre (16 g) de levadura en polvo",
            "200 g de piña en almíbar (una parte para la masa y otra para la decoración)",
            "2 cucharadas de azúcar (para caramelizar la piña de la decoración)"
        ],
        steps: [
            "Precalienta el horno a 180°C (calor arriba y abajo). Engrasa y enharina un molde redondo de aproximadamente 20 cm de diámetro.",
            "Escurre bien la piña en almíbar. Reserva el almíbar.",
            "Corta 100 g de piña en cubitos pequeños. Reserva.",
            "Corta el resto de la piña en rodajas o trozos para la decoración. Reserva.",
            "En un bol pequeño, mezcla las rodajas o trozos de piña para la decoración con las 2 cucharadas de azúcar. Reserva.",
            "En un bol grande, bate la mantequilla ablandada con el azúcar hasta obtener una mezcla pálida y cremosa. Puedes usar una batidora eléctrica para facilitar el proceso.",
            "Incorpora los huevos uno a uno, batiendo bien después de cada adición hasta que estén completamente integrados.",
            "Añade el extracto de vainilla y mezcla suavemente.",
            "En otro bol, tamiza la harina junto con la levadura en polvo.",
            "Ve añadiendo la mezcla de harina y levadura al bol de los ingredientes húmedos de forma gradual, alternando con la leche. Comienza y termina con la harina, mezclando a velocidad baja o con movimientos envolventes hasta que todos los ingredientes estén bien combinados y no queden grumos.",
            "Incorpora los cubitos de piña a la masa y mezcla suavemente para distribuirlos de manera uniforme.",
            "Vierte la masa en el molde preparado y extiéndela de manera uniforme.",
            "Coloca las rodajas o trozos de piña caramelizada sobre la superficie de la masa, formando un diseño bonito si lo deseas.",
            "Hornea durante unos 40-50 minutos, o hasta que al insertar un palillo en el centro, este salga limpio y la superficie esté dorada. El tiempo de horneado puede variar ligeramente según tu horno.",
            "Una vez horneado, retira el bizcocho del horno y déjalo enfriar en el molde durante unos 10 minutos antes de desmoldarlo sobre una rejilla para que se enfríe por completo.",
            "Si deseas, puedes pincelar el bizcocho con un poco del almíbar reservado para darle más brillo y sabor."
        ],
        href: "/recipes/bizcocho-pina-caramelizada",
        dataAiHint: "pineapple upside down cake",
        publishedAt: "2025-09-01",
        prepTime: "1h 10min",
        difficulty: "Fácil",
        servings: "Molde 20cm"
    },
    {
        id: 'barritas-pan-ajo-queso',
        title: "Barritas de Pan de Ajo Crujiente con Queso y Toque Canalla",
        quote: "Pan de ajo crujiente, con queso fundente y un ingrediente secreto que te hará querer más… ideal para acompañar cenas, picoteos o tu menú navideño sin gastar una fortuna. Olvídate del pan de ajo aburrido de siempre. Estas barritas crujientes por fuera, suaves y llenas de sabor por dentro, llevan queso fundente y un toque original que las hace únicas. Son perfectas para picar, acompañar sopas, guisos o simplemente para devorarlas mientras nadie te mira. 😏",
        description: "Olvídate del pan de ajo aburrido. Estas barritas crujientes por fuera, suaves por dentro, llevan queso fundente y un toque de romero que las hace únicas. Ideales para picar o acompañar cualquier plato.",
        image: "https://natirecetascaseras.wordpress.com/wp-content/uploads/2025/08/barritas-de-pan-de-ajo-crujiente-con-queso-y-toque-canalla-f09fa784f09fa780.png",
        image2: "https://natirecetascaseras.wordpress.com/wp-content/uploads/2025/08/barritas-de-pan-de-ajo-crujiente-con-queso-y-toque-canalla-f09fa784f09fa780-1.png",
        tags: ["Panes", "Aperitivos", "Queso", "Fácil"],
        ingredients: [
            "250 g de harina de trigo",
            "5 g de levadura seca",
            "150 ml de agua templada",
            "2 cucharadas de aceite de oliva",
            "1/2 cucharadita de sal",
            "3 dientes de ajo finamente picados",
            "100 g de queso rallado (mezcla de cheddar y mozzarella)",
            "30 g de parmesano rallado para gratinar",
            "1 cucharadita de romero fresco picado",
            "1 cucharada de mantequilla derretida para pincelar",
            "Sal gruesa para espolvorear"
        ],
        steps: [
            "Preparar la masa: mezcla la harina, levadura, sal y agua templada hasta obtener una masa suave. Amasa 5-7 minutos y deja reposar tapada hasta que doble su tamaño (~1 hora).",
            "Formar las barritas: divide la masa en 4 partes. Estira cada una en forma de barrita de unos 2-3 cm de grosor.",
            "Preparar el relleno: mezcla el ajo picado con el queso rallado y el romero.",
            "Rellenar y enrollar: haz un pequeño surco a lo largo de cada barrita y coloca la mezcla de ajo, queso y romero. Cierra un poco el surco, dejando el queso asomando ligeramente.",
            "Pincelar y espolvorear: pinta las barritas con mantequilla derretida y espolvorea un poco de parmesano y sal gruesa.",
            "Hornear: horno precalentado a 200°C durante 18-20 minutos o hasta que estén doradas y crujientes."
        ],
        natiTip: "Si quieres que queden todavía más crujientes, mete un pequeño recipiente con agua en el horno durante la cocción. Así el pan desarrolla una corteza perfecta y el queso fundente queda irresistible.",
        variations: [
            "Picante: añade unas hojitas de chile rojo picado a la mezcla de queso.",
            "Herbáceo: sustituye el romero por tomillo o albahaca fresca.",
            "Veggie: usa queso vegano fundente y un poco de levadura nutricional para gratinar."
        ],
        accompanimentSuggestions: [
            { text: "Sopas o cremas de verduras", href: "#" },
            { text: "Guisos o como aperitivo", href: "#" }
        ],
        href: "/recipes/barritas-pan-ajo-queso",
        dataAiHint: "garlic bread cheese sticks",
        publishedAt: "2025-08-31",
        servings: "4 barritas",
        difficulty: "Fácil",
        prepTime: "1.5h"
    },
    {
        id: 'canape-salmon-se-viste-de-gala',
        title: "Canapé 'El Salmón Se Viste de Gala'",
        quote: "Porque un salmón bien puesto alegra más que el árbol de Navidad.",
        description: "Este canapé junta el ahumado del salmón, la suavidad de un queso crema con eneldo, el toque fresco del pepino y el crujiente de un pan fino tostado. Todo coronado con ralladura de limón y un chorrito de aceite de oliva virgen extra. Una combinación elegante, festiva y ligera que hará brillar tus aperitivos navideños con el sabor de siempre, pero con estilo canalla.",
        image: "https://natirecetascaseras.wordpress.com/wp-content/uploads/2025/07/canape-el-salmon-se-viste-de-gala.jpg",
        image2: "https://natirecetascaseras.wordpress.com/wp-content/uploads/2025/07/canape-el-salmon-se-viste-de-gala-1.jpg",
        tags: ["Aperitivos", "Navidad", "Salmón", "Canapés Salados"],
        ingredients: [
            "12 rebanadas finas de pan de centeno o baguette",
            "150 g de queso crema (puedes usar mascarpone o tipo Philadelphia)",
            "1 cucharada de eneldo fresco picado (o seco)",
            "6-8 lonchas de salmón ahumado, cortadas en tiras",
            "½ pepino en rodajas finas",
            "Ralladura de ½ limón",
            "Pimienta negra recién molida",
            "Aceite de oliva virgen extra",
            "Opcional: brotes de eneldo o cebollino para decorar"
        ],
        steps: [
            "Mezclar el queso crema con el eneldo picado y un poco de pimienta negra hasta obtener una crema aromática.",
            "Tostar las rebanadas de pan en horno a 180°C durante 5-7 minutos con un chorrito de aceite de oliva para que queden crujientes.",
            "Untar cada tostada con la crema de queso y eneldo.",
            "Colocar una rodaja fina de pepino y encima las tiras de salmón ahumado de forma decorativa.",
            "Añadir ralladura de limón para dar frescor y aroma.",
            "Decorar con un chorrito de aceite de oliva y brotes de eneldo o cebollino si se desea.",
            "Servir en el momento para mantener la frescura y el crujiente del pan."
        ],
        natiTip: "Si quieres darle un puntito picante, añade unas gotas de salsa sriracha mezcladas en el queso crema antes de untar, o una pizca de guindilla en polvo por encima del salmón para un toque rebelde y sorprendente.",
        accompanimentSuggestions: [
            { text: "Un espumoso brut bien frío", href: "#" },
            { text: "Un vermú blanco con un twist de limón y hielo", href: "#" }
        ],
        servings: "12 unidades",
        href: "/recipes/canape-salmon-se-viste-de-gala",
        dataAiHint: "salmon canape dill",
        publishedAt: "2025-08-31"
    },
    {
        id: 'berenjenas-parrilla-miel-yogur',
        title: "Berenjenas a la Parrilla con Miel de Romero y Yogur Griego",
        quote: "Cuando la berenjena se pone sexy, la miel se atreve, y el yogur se hace el interesante…",
        description: "Esta receta es el matrimonio perfecto entre lo dulce de la miel de romero, lo cremoso del yogur griego, y ese toque ahumado de la parrilla. Un plato sencillo, fresco, con mucho flow y un sabor que te va a hacer querer más. 😋",
        image: "https://natirecetascaseras.wordpress.com/wp-content/uploads/2025/08/berenjenas-a-la-parrilla-con-miel-de-romero-y-yogur-griego-c2a1estilo-nati-f09f988e.png",
        image2: "https://natirecetascaseras.wordpress.com/wp-content/uploads/2025/08/berenjenas-a-la-parrilla-con-miel-de-romero-y-yogur-griego-c2a1estilo-nati-f09f988e-1.png",
        tags: ["Verduras", "Comidas", "Cenas", "Fácil"],
        ingredients: [
            "2 berenjenas grandes",
            "1 cucharada de aceite de oliva virgen extra",
            "Sal y pimienta al gusto",
            "2 cucharadas de miel de romero",
            "1 taza de yogur griego natural",
            "Jugo de 1 limón",
            "Un puñado de hojas de menta",
            "Romero fresco para decorar"
        ],
        steps: [
            "Lava las berenjenas y córtalas en rodajas de 1 cm. Rocíalas con aceite de oliva, sal y pimienta.",
            "Calienta una parrilla o sartén y cocina las rodajas 3-4 minutos por cada lado, hasta que estén doradas.",
            "Mientras, mezcla el yogur griego con el limón, sal y pimienta. Enfría en la nevera.",
            "Coloca las berenjenas en un plato, baña con la miel de romero y añade una cucharada de yogur griego por encima.",
            "Decora con menta fresca y ramitas de romero."
        ],
        natiTip: "Cuando estés montando la berenjena, no escatimes en la miel de romero. El truco está en bañarla bien, para que quede esa capa jugosa y llena de sabor que hace que todos pregunten: “¿Qué has puesto en esto?”.",
        variations: [
            "Berenjenas a lo 'Fiesta Mediterránea': en lugar de miel de romero, añade pesto y queso feta desmenuzado.",
            "La versión carnívora: rellena las berenjenas con carne de cordero picada, tomates secos y olivas negras.",
            "Berenjenas 'veggie explosion': añade espinacas salteadas y tomates cherry a la mezcla."
        ],
        accompanimentSuggestions: [
            { text: "Pan crujiente para mojar", href: "#" },
            { text: "Ensalada verde con aguacate", href: "#" }
        ],
        href: "/recipes/berenjenas-parrilla-miel-yogur",
        dataAiHint: "grilled eggplant yogurt",
        publishedAt: "2025-08-31"
    },
    {
        id: 'mini-pizzas-berenjena-pesto-pistachos',
        title: "Mini Pizzas de Berenjena con Pesto de Pistachos",
        quote: "¿Te apetece una pizza pero quieres algo ligero, original y vegano?",
        description: "Estas mini pizzas de berenjena son la solución perfecta. En lugar de una base de masa tradicional, usamos rodajas de berenjena asadas, lo que las convierte en una opción saludable y sin gluten. Pero la verdadera estrella es el pesto de pistachos, que le da un toque sofisticado y un sabor increíblemente fresco. Son fáciles de preparar y perfectas como aperitivo, entrante o una cena ligera. ¡Sorprende a todos con estas mini pizzas llenas de sabor y color!",
        image: "https://natirecetascaseras.wordpress.com/wp-content/uploads/2025/06/gemini_generated_image_2iomgx2iomgx2iom.jpeg",
        image2: "https://natirecetascaseras.wordpress.com/wp-content/uploads/2025/06/gemini_generated_image_1579df1579df1579.jpeg",
        tags: ["Aperitivos", "Vegano", "Fácil", "Cenas"],
        ingredients: [
            "2 berenjenas medianas, cortadas en rodajas de 1 cm de grosor",
            "200 g de tomates cherry, partidos por la mitad",
            "50 g de aceitunas negras sin hueso, en rodajas",
            "Orégano seco al gusto",
            "Aceite de oliva virgen extra",
            "Sal y pimienta negra al gusto",
            "Para el Pesto de Pistachos:",
            "70 g de pistachos pelados (sin salar, si es posible)",
            "1 manojo grande de albahaca fresca",
            "1 diente de ajo pequeño",
            "2 cucharadas de levadura nutricional (opcional, para un sabor a queso)",
            "4 cucharadas de aceite de oliva virgen extra",
            "2-3 cucharadas de agua (o más, para ajustar la consistencia)",
            "Zumo de 1/2 limón",
            "Sal y pimienta negra al gusto"
        ],
        steps: [
            "Prepara las Berenjenas: Precalienta el horno a 200 °C. Coloca las rodajas de berenjena en una bandeja para horno, pincélalas ligeramente con aceite de oliva, y espolvorea con sal y pimienta. Ásalas durante 15-20 minutos, o hasta que estén tiernas y ligeramente doradas. Retira del horno y reserva.",
            "Prepara el Pesto de Pistachos: Mientras las berenjenas se asan, coloca todos los ingredientes del pesto (pistachos, albahaca, ajo, levadura nutricional, aceite de oliva, agua, zumo de limón, sal y pimienta) en un procesador de alimentos o batidora. Procesa hasta obtener una salsa homogénea y cremosa. Añade más agua si es necesario para ajustar la consistencia deseada.",
            "Monta las Mini Pizzas: Una vez que las rodajas de berenjena estén ligeramente templadas, úntalas generosamente con el pesto de pistachos.",
            "Coloca los tomates cherry partidos por la mitad y las aceitunas negras en rodajas sobre el pesto. Espolvorea con un poco de orégano seco.",
            "Hornea (opcional): Si quieres que estén calientes, hornea las mini pizzas durante 5-7 minutos más, o hasta que los ingredientes estén ligeramente calentados.",
            "Sirve: Sirve las mini pizzas inmediatamente. ¡Son deliciosas tanto calientes como a temperatura ambiente!"
        ],
        href: "/recipes/mini-pizzas-berenjena-pesto-pistachos",
        dataAiHint: "eggplant pizza pesto",
        publishedAt: "2025-06-09"
    },
    {
        id: 'mini-cheesecake-yogur-frambuesa',
        title: "Mini Cheesecake de Yogur y Frambuesa con Crumble de Pistacho y Limón (MiniRebelde™)",
        quote: "Un bocado que mezcla frescura, crujiente y un toque canalla: frambuesa, pistacho y limón para despertar tus sentidos.",
        description: "Mini cheesecake individual de yogur con coulis de frambuesa, crumble de pistacho y un toque de limón rallado. Ideal como postre fresco, elegante y con personalidad, parte de la colección de Nati Recetas Caseras.",
        image: "https://natirecetascaseras.wordpress.com/wp-content/uploads/2025/08/mini-cheesecake-de-yogur-y-frambuesa-con-crumble-de-pistacho-y-limon.png",
        image2: "https://natirecetascaseras.wordpress.com/wp-content/uploads/2025/08/mini-cheesecake-de-yogur-y-frambuesa-con-crumble-de-pistacho-y-limon-2.png",
        tags: ["Postres", "Tartas", "Fácil", "Yogur"],
        ingredients: [
            "Para la base: 100 g de galletas digestive o tipo María, 40 g de mantequilla derretida, 20 g de pistachos picados (opcional)",
            "Para la crema: 250 g de queso crema, 150 g de yogur natural, 50 g de azúcar, Ralladura de 1 limón, 1 cucharadita de esencia de vainilla",
            "Para el coulis: 150 g de frambuesas frescas o congeladas, 20 g de azúcar, 1 cucharadita de jugo de limón",
            "Para el crumble (opcional): 30 g de pistachos picados, 1 cucharada de azúcar moreno"
        ],
        steps: [
            "Precalienta el horno a 160°C. Prepara un molde para muffins con cápsulas de papel o silicona.",
            "Tritura las galletas y mézclalas con mantequilla derretida y pistachos picados. Reparte la mezcla en las cápsulas formando la base y presiona ligeramente. Reserva.",
            "Bate el queso crema con el yogur, azúcar, ralladura de limón y esencia de vainilla hasta obtener una mezcla suave.",
            "Rellena las cápsulas sobre la base de galleta, llenando casi hasta arriba.",
            "Hornea 20-25 minutos, hasta que los bordes estén firmes y el centro ligeramente tembloroso. Deja enfriar completamente.",
            "Para el coulis, calienta frambuesas, azúcar y jugo de limón 5 minutos hasta que se forme un puré suave. Deja enfriar.",
            "Vierte un poco de coulis sobre cada mini cheesecake y decora con el crumble de pistacho.",
            "Refrigera mínimo 2 horas antes de servir para que tomen consistencia."
        ],
        natiTip: "Si quieres un efecto visual top, añade unas frambuesas enteras y hojas de menta fresca sobre cada mini cheesecake. ¡El toque canalla final!",
        variations: [
            "ChocoRebelde™: sustituye la ralladura de limón por cacao en polvo y añade chips de chocolate blanco.",
            "TropicalRebelde™: cambia el coulis por mango triturado con un puntito de chile dulce.",
            "Vegano: reemplaza queso crema por crema vegetal y yogur por yogur de soja, azúcar a gusto."
        ],
        accompanimentSuggestions: [
            { text: "Té verde o infusión de frutas rojas", href: "#" },
            { text: "Helado de vainilla o crema de mascarpone", href: "#" },
            { text: "Café espresso intenso", href: "#" }
        ],
        href: "/recipes/mini-cheesecake-yogur-frambuesa",
        dataAiHint: "raspberry pistachio cheesecake",
        publishedAt: "2025-08-28"
    },
    {
        id: 'lomo-a-la-sarten-patatas-crujientonas-limon',
        title: "Lomo a la Sartén con Patatas “Crujientonas” al Limón",
        quote: "Lo sencillo también puede ser memorable… si le pones cariño, ajo y un chorrito de limón.",
        description: "Hoy te traigo un plato que huele a casa y sabe a bar de barrio, pero con un toque de alegría: lomo jugoso a la sartén con unas patatas crujientonas al limón que no querrás dejar de picar. Una receta sencilla para cualquier día, de esas que haces mientras charlas, te tomas un café o tienes a los peques dando vueltas. Perfecta para una comida rápida pero casera, sin complicaciones y con sabor de verdad.",
        image: "https://natirecetascaseras.wordpress.com/wp-content/uploads/2025/07/lomo-a-la-sarten-con-patatas-crujientonas-al-limon.jpg",
        image2: "https://natirecetascaseras.wordpress.com/wp-content/uploads/2025/07/lomo-a-la-sarten-con-patatas-crujientonas-al-limon-2.jpg",
        tags: ["Carnes", "Comidas", "Cenas", "Fácil"],
        ingredients: [
            "4 filetes de lomo de cerdo",
            "3-4 patatas medianas",
            "2 dientes de ajo",
            "Zumo de ½ limón",
            "Ralladura de ½ limón",
            "Perejil fresco",
            "Sal y pimienta",
            "Aceite de oliva virgen extra"
        ],
        steps: [
            "Prepara las patatas: Pélalas y córtalas en bastones finos o en cubitos pequeños. Enjuágalas bajo el grifo para quitar el almidón y sécalas bien con un paño limpio.",
            "Fríe las patatas: En una sartén con aceite caliente, fríe las patatas hasta que estén doradas y crujientes. Retira y ponlas sobre papel de cocina.",
            "Aliña las patatas: Mientras están calientes, mézclalas con ralladura de limón, un chorrito de zumo de limón, perejil picado y sal.",
            "Prepara el lomo: Salpimienta los filetes. En otra sartén con un chorrito de aceite de oliva, dora los ajos laminados, añade el lomo y cocina por ambos lados hasta que estén jugosos y dorados.",
            "Sirve: Coloca las patatas crujientonas en un lado del plato y el lomo al otro, con los ajitos dorados por encima y un poco más de perejil fresco."
        ],
        natiTip: "Si quieres un toque extra, añade un poquito de pimentón dulce o picante a las patatas al final. Para el lomo, puedes añadir un chorrito de vino blanco o un poquito de brandy antes de finalizar para un sabor más profundo. Acompáñalo con una ensalada rápida de hojas verdes con tomate para tener un plato completo.",
        href: "/recipes/lomo-a-la-sarten-patatas-crujientonas-limon",
        dataAiHint: "pork loin potatoes",
        publishedAt: "2025-07-02"
    },
    {
        id: 'filete-a-la-parrilla-con-chimichurri-de-mango-y-jalapeno',
        title: "Filete a la Parrilla con Chimichurri de Mango y Jalapeño",
        description: "Prepara tus sentidos para una experiencia culinaria vibrante y llena de sabor. Este jugoso filete a la parrilla se realza con un chimichurri fresco y exótico de mango y jalapeño, que aporta un toque dulce, picante y aromático. Una combinación perfecta para disfrutar al aire libre.",
        image: "https://natirecetascaseras.wordpress.com/wp-content/uploads/2025/04/filete-a-la-parrilla-con-chimichurri-de-mango-y-jalapeno-by-nati-recetas-caseras.jpeg",
        image2: "https://natirecetascaseras.wordpress.com/wp-content/uploads/2025/04/gemini_generated_image_uy8d3quy8d3quy8d.jpeg",
        tags: ["Carnes", "Comidas", "Cenas", "Fácil"],
        ingredients: [
          "2 filetes de ternera de unos 180-200g cada uno (solomillo, lomo alto o bajo)",
          "2 cucharadas de aceite de oliva virgen extra",
          "Sal y pimienta negra recién molida al gusto",
          "Para el Chimichurri de Mango y Jalapeño:",
          "1 mango maduro, pelado y picado finamente",
          "1 jalapeño pequeño, sin semillas y picado finamente (ajusta la cantidad al gusto)",
          "½ taza de cilantro fresco picado",
          "¼ taza de perejil fresco picado",
          "2 dientes de ajo picados finamente",
          "¼ cebolla roja pequeña, picada finamente",
          "2 cucharadas de vinagre de vino tinto",
          "¼ taza de aceite de oliva virgen extra",
          "El zumo de ½ lima",
          "Sal y pimienta negra recién molida al gusto"
        ],
        steps: [
          "Prepara el chimichurri: En un bol, mezcla el mango picado, el jalapeño, el cilantro, el perejil, el ajo, la cebolla roja, el vinagre de vino tinto, el aceite de oliva y el zumo de lima. Sazona con sal y pimienta al gusto. Mezcla bien y reserva.",
          "Prepara los filetes: Sazona los filetes por ambos lados con sal y pimienta negra recién molida.",
          "Cocina los filetes a la parrilla: Precalienta la parrilla a fuego medio-alto. Unta los filetes con aceite de oliva. Cocina los filetes durante 3-5 minutos por cada lado para un término medio (o más tiempo, según tu preferencia).",
          "Sirve: Sirve los filetes calientes, cubiertos con el chimichurri de mango y jalapeño."
        ],
        variations: [
          "Experimenta con otros frutos como piña o melocotón en el chimichurri.",
          "Añade otras hierbas frescas como menta o albahaca al chimichurri.",
          "Añade una pizca de pimentón ahumado al chimichurri.",
          "Sustituye el vinagre de vino tinto por vinagre balsámico para un sabor más dulce."
        ],
        accompanimentSuggestions: [
          { text: "Arroz Basmati", href: "#" },
          { text: "Ensalada de Maíz y Aguacate", href: "#" },
          { text: "Patatas Asadas con Hierbas", href: "#" },
          { text: "Vegetales a la Parrilla", href: "#" }
        ],
        servings: "2 personas",
        href: "/recipes/filete-a-la-parrilla-con-chimichurri-de-mango-y-jalapeno",
        dataAiHint: "grilled steak mango chimichurri",
        publishedAt: "2025-05-06"
      },
    {
        id: 'filetes-rusos-caseros',
        title: "Filetes rusos caseros: una receta tradicional y deliciosa",
        description: "Jugosos, sabrosos y de una simplicidad maravillosa en su preparación, se presentan como la elección ideal para cualquier reunión familiar o una cena con amigos donde la buena comida es la estrella.",
        image: "https://natirecetascaseras.wordpress.com/wp-content/uploads/2025/03/gemini_generated_image_u8ykwmu8ykwmu8yk.jpg",
        image2: "https://natirecetascaseras.wordpress.com/wp-content/uploads/2025/03/gemini_generated_image_v2gr5v2gr5v2gr5v.jpg",
        tags: ["Carnes", "Comidas", "Cenas", "Fácil"],
        ingredients: [
            "500 g de carne picada mixta (ternera y cerdo)",
            "1 huevo",
            "2 dientes de ajo picados",
            "Perejil fresco picado",
            "Pan rallado",
            "Leche",
            "Harina",
            "Sal y pimienta al gusto",
            "Aceite de oliva virgen extra"
        ],
        steps: [
            "En un bol grande, mezcla la carne picada, el huevo, el ajo picado y el perejil.",
            "Remoja un poco de pan rallado en leche y añádelo a la mezcla. Salpimienta al gusto y mezcla bien hasta obtener una masa homogénea.",
            "Forma pequeñas porciones de la masa y dales forma redonda y aplastada. Pásalos por harina para que no se peguen.",
            "Calienta aceite de oliva virgen extra en una sartén y fríe los filetes rusos hasta que estén dorados por ambos lados.",
            "Una vez dorados, reduce el fuego y cocina los filetes durante unos minutos más para que se cocinen por dentro.",
            "Sirve los filetes rusos calientes, acompañados de tu guarnición favorita."
        ],
        variations: [
            "Puedes añadir cebolla picada a la mezcla para darle un toque extra de sabor.",
            "Si te gusta el queso, puedes añadir queso rallado a la mezcla o colocar una loncha de queso sobre cada filete antes de servir.",
            "Para una versión más ligera, puedes hornear los filetes rusos en lugar de freírlos.",
            "Puedes añadirle a la carne picada, un poco de pimentón dulce, o picante, según gustos."
        ],
        href: "/recipes/filetes-rusos-caseros",
        dataAiHint: "russian steaks",
        publishedAt: "2025-03-14",
        videoUrl: "https://youtu.be/5YT2T8qkSYc"
    },
    {
        id: 'bizcocho-miso-caramelo-salado',
        title: "Bizcocho de Miso y Caramelo Salado Canalla (Bizco-miso™)",
        quote: "Este bizcocho une lo mejor de dos mundos: la suavidad de un bizcocho casero de toda la vida y el golpe inesperado de sabor del miso blanco, que potencia el caramelo salado como si fueran amantes prohibidos.",
        description: "El resultado: un dulce jugoso, con fondo umami y un puntito rebelde que engancha.",
        image: "https://natirecetascaseras.wordpress.com/wp-content/uploads/2025/08/bizcocho-de-miso-y-caramelo-salado-canalla-f09f8db0f09f94a5-2.png",
        image2: "https://natirecetascaseras.wordpress.com/wp-content/uploads/2025/08/bizcocho-de-miso-y-caramelo-salado-canalla-f09f8db0f09f94a5.png",
        tags: ["Bizcochos", "Postres", "Fácil"],
        ingredients: [
            "Para el bizcocho:",
            "200 g de harina de trigo",
            "150 g de azúcar moreno",
            "100 g de mantequilla (a temperatura ambiente)",
            "3 huevos L",
            "125 g de yogur natural cremoso",
            "2 cucharadas de miso blanco (shiro miso)",
            "1 sobre de levadura química (16 g)",
            "1 pizca de sal",
            "Para el caramelo salado al miso:",
            "150 g de azúcar",
            "80 ml de nata líquida (mín. 35% MG)",
            "40 g de mantequilla",
            "1 cucharadita de miso blanco"
        ],
        steps: [
            "Precalienta el horno a 180 °C, calor arriba y abajo.",
            "Bate la mantequilla con el azúcar hasta que quede cremosa. Añade los huevos uno a uno y sigue batiendo.",
            "Incorpora el yogur y el miso blanco. Se integrará en la masa y dará ese toque umami que equilibra el dulzor.",
            "Tamiza harina, levadura y sal. Añádelo poco a poco a la mezcla hasta conseguir una masa homogénea.",
            "Vierte en un molde engrasado y hornea 35-40 minutos, hasta que al pinchar salga limpio. Deja enfriar.",
            "Haz el caramelo salado al miso: pon el azúcar en un cazo a fuego medio sin remover hasta que caramelice. Añade la nata caliente poco a poco (cuidado, burbujea). Incorpora la mantequilla y finalmente el miso blanco. Mezcla hasta que quede cremoso.",
            "Coronación canalla: vierte el caramelo salado sobre el bizcocho ya frío, dejando que caiga de forma irregular y tentadora."
        ],
        natiTip: "Si quieres que el caramelo quede con ese toque brillante de pastelería, añade una pizquita de sal en escamas al final. El contraste es brutal.",
        variations: [
            "Sustituye el yogur por queso crema para un bizcocho más denso y goloso.",
            "Añade nueces tostadas a la masa para un plus crujiente.",
            "Cámbialo por miso rojo para un sabor más potente (ojo, más intenso)."
        ],
        accompanimentSuggestions: [
            { text: "Café solo bien cargado", href: "#" },
            { text: "Té verde matcha", href: "#" },
            { text: "Licorcito de avellanas", href: "#" }
        ],
        href: "/recipes/bizcocho-miso-caramelo-salado",
        dataAiHint: "miso caramel cake",
        publishedAt: "2025-08-28"
    },
    {
        id: 'filete-wellington-con-masa-filo',
        title: "Filete Wellington con Masa Filo Crujiente, Tapenade y Reducción de Higos",
        quote: "Eleva el clásico Filete Wellington a nuevas alturas con esta versión reinventada que fusiona tradición y vanguardia.",
        description: "Un jugoso filete de ternera, cuidadosamente seleccionado por su ternura y sabor, se envuelve en una crujiente capa de masa filo que aporta un contraste perfecto de texturas. La masa está untada con un intenso tapenade de aceitunas negras, que aporta un toque salado y profundo, mientras que delicadas láminas de jamón ibérico añaden un matiz de sofisticación y riqueza. La experiencia culmina con una exquisita reducción de vino tinto, que se entrelaza con higos frescos, creando un balance dulce y ácido, todo realzado con un toque balsámico que eleva cada bocado.",
        image: "https://natirecetascaseras.wordpress.com/wp-content/uploads/2025/04/filete-wellington-con-masa-filo-crujiente-tapenade-y-reduccion-de-higos-by-nati-recetas-caseras-2.jpeg",
        image2: "https://natirecetascaseras.wordpress.com/wp-content/uploads/2025/04/filete-wellington-con-masa-filo-crujiente-tapenade-y-reduccion-de-higos-by-nati-recetas-caseras.jpeg",
        tags: ["Carnes", "Comidas", "Cenas", "Gourmet"],
        ingredients: [
          "Para el Filete Wellington:",
          "2 filetes de ternera de unos 180-200g cada uno (solomillo, lomo alto o bajo)",
          "6 láminas de masa filo",
          "100g de tapenade de aceitunas negras",
          "8 lonchas finas de jamón ibérico",
          "2 cucharadas de aceite de oliva virgen extra",
          "1 huevo batido",
          "Sal y pimienta negra recién molida al gusto",
          "Para la Reducción de Vino Tinto e Higos:",
          "250ml de vino tinto (un Rioja o un Cabernet Sauvignon funcionan bien)",
          "4 higos frescos, cortados en cuartos",
          "2 cucharadas de vinagre balsámico",
          "1 cucharada de azúcar moreno (opcional, según el dulzor de los higos)",
          "Una pizca de mantequilla (opcional, para dar brillo)"
        ],
        steps: [
          "Prepara los filetes: Sazona los filetes por ambos lados con sal y pimienta negra recién molida. Sella los filetes en una sartén caliente con aceite de oliva durante 1-2 minutos por cada lado, solo para dorarlos ligeramente. Retira los filetes de la sartén y déjalos enfriar.",
          "Prepara la masa filo: Extiende una lámina de masa filo sobre una superficie limpia. Pincélala ligeramente con aceite de oliva. Coloca otra lámina encima y vuelve a pincelar. Repite con las 6 láminas.",
          "Monta el Wellington: Extiende la masa filo. Unta una capa fina de tapenade sobre la masa, dejando un borde libre de unos 2 cm. Cubre el tapenade con las lonchas de jamón ibérico. Coloca el filete en el centro del jamón.",
          "Envuelve el filete: Dobla los lados de la masa filo sobre el filete, sellando bien los bordes. Pincela la superficie con huevo batido.",
          "Hornea: Precalienta el horno a 200°C (180°C con ventilador). Coloca los Wellingtons en una bandeja de horno y hornea durante 15-20 minutos, o hasta que la masa esté dorada y crujiente y el filete esté cocinado a tu gusto.",
          "Prepara la reducción: Mientras se hornea el filete, prepara la reducción. En una cacerola, combina el vino tinto, los higos y el vinagre balsámico. Lleva a ebullición a fuego medio. Reduce el fuego y cocina a fuego lento durante unos 15-20 minutos, o hasta que la salsa haya espesado y los higos estén tiernos. Si deseas un acabado más brillante, retira del fuego y añade una pizca de mantequilla, removiendo hasta que se derrita. Prueba y ajusta el dulzor si es necesario.",
          "Sirve: Sirve los Filetes Wellington calientes, cortados en rodajas, y baña con la deliciosa reducción de vino tinto e higos."
        ],
        variations: [
          "Duxelles de Champiñones: Sustituye el tapenade por una duxelles de champiñones (champiñones picados y salteados con chalotas y hierbas).",
          "Mostaza de Dijon: Unta una fina capa de mostaza de Dijon sobre el filete antes de envolverlo con el jamón.",
          "Otras Frutas: Experimenta con otras frutas en la reducción, como cerezas o arándanos."
        ],
        accompanimentSuggestions: [
            { text: "Puré de Patatas con Trufa", href: "#" },
            { text: "Espárragos Trigueros a la Parrilla", href: "#" },
            { text: "Ensalada de Rúcula y Parmesano", href: "#" },
            { text: "Patatas Dauphinoise", href: "#" }
        ],
        href: "/recipes/filete-wellington-con-masa-filo",
        dataAiHint: "beef wellington filo",
        publishedAt: "2025-06-02",
    },
    {
        id: 'bizcocho-de-coco-y-pina-con-crema-de-coco',
        title: "Bizcocho de Coco y Piña con Crema de Coco",
        quote: "¿Te apetece un bizcocho con un toque tropical y una textura que no podrás resistir?",
        description: "Este bizcocho de coco, hecho en un molde redondo, te va a sorprender con la jugosidad de la piña y la cremosidad del coco. ¡Es un bocado exótico y riquísimo que te llevará directo al paraíso!",
        image: "https://natirecetascaseras.wordpress.com/wp-content/uploads/2025/05/gemini_generated_image_qkdrhqkdrhqkdrhq.jpeg",
        image2: "https://natirecetascaseras.wordpress.com/wp-content/uploads/2025/05/gemini_generated_image_oc042soc042soc04.jpeg",
        tags: ["Bizcochos", "Postres", "Fruta", "Coco", "Piña"],
        ingredients: [
            "3 huevos grandes",
            "200 g de azúcar",
            "120 ml de aceite de girasol o oliva suave",
            "200 g de piña en almíbar escurrida y cortada en trozos pequeños",
            "150 g de coco rallado",
            "250 g de harina de trigo",
            "1 sobre (16 g) de levadura química",
            "Para la crema de coco: 200 ml de leche de coco, 2 yemas de huevo, 50 g de azúcar, 20 g de maicena"
        ],
        steps: [
            "Precalienta el horno a 180°C (calor arriba y abajo). Engrasa y enharina un molde redondo de 20 cm de diámetro.",
            "Bate los huevos y el azúcar: En un bol grande, bate los huevos junto con el azúcar hasta obtener una mezcla pálida y espumosa.",
            "Incorpora el aceite y el coco: Agrega el aceite y 100 g de coco rallado a la mezcla de huevos y azúcar. Bate suavemente hasta integrar.",
            "Añade los ingredientes secos: En otro bol, tamiza la harina junto con la levadura. Incorpora gradualmente los ingredientes secos a la mezcla líquida, batiendo a velocidad baja o con movimientos envolventes hasta que no queden grumos.",
            "Agrega la piña: Incorpora los trozos de piña a la masa y mezcla suavemente para distribuirlos de manera uniforme.",
            "Vierte en el molde: Vierte la masa en el molde preparado y extiéndela de manera uniforme.",
            "Hornea: Hornea en el horno precalentado durante unos 35-45 minutos, o hasta que al insertar un palillo en el centro salga limpio.",
            "Prepara la crema de coco: Mientras el bizcocho se hornea, prepara la crema. En un cazo, mezcla la leche de coco, las yemas, el azúcar y la maicena. Cocina a fuego medio, removiendo constantemente, hasta que la crema espese. Retira del fuego y deja enfriar.",
            "Enfría y decora: Retira el bizcocho del horno y déjalo enfriar en el molde durante unos minutos antes de desmoldarlo sobre una rejilla para que se enfríe por completo. Una vez frío, cubre el bizcocho con la crema de coco y espolvorea con el coco rallado restante."
        ],
        natiTip: "Este bizcocho de coco se conserva bien en la nevera, en un recipiente hermético, durante unos 3-4 días.",
        href: "/recipes/bizcocho-de-coco-y-pina-con-crema-de-coco",
        dataAiHint: "coconut pineapple cake",
        publishedAt: "2025-08-27",
    },
    {
        id: 'alfajormisu',
        title: "Alfajormisú™: el postre que junta a Messi con el tiramisú",
        quote: "No todos los amores son eternos, pero este postre… este sí que te deja marcado.",
        description: "Un tiramisú se fue de vacaciones a Buenos Aires, se lió con un alfajor y nació esta delicia indecente. Capas de bizcochos humedecidos en café con un toque de ron, dulce de leche que se derrite del gusto y crema de mascarpone suave.",
        image: "https://natirecetascaseras.wordpress.com/wp-content/uploads/2025/06/alfajormisue284a2-el-postre-que-junta-a-messi-con-el-tiramisu-y-les-da-dulce-de-leche-1.jpg",
        image2: "https://natirecetascaseras.wordpress.com/wp-content/uploads/2025/06/alfajormisue284a2-el-postre-que-junta-a-messi-con-el-tiramisu-y-les-da-dulce-de-leche.jpg",
        tags: ["Postres", "La familia misú", "Dulce de Leche"],
        ingredients: [
            "Para la base: 200 g de bizcochos de soletilla, 200 ml de café fuerte frío, 2 cucharadas de ron (opcional)",
            "Para la crema: 250 g de mascarpone, 200 ml de nata para montar (35% MG), 3 cucharadas de dulce de leche, 3 cucharadas de azúcar glas",
            "Para montar: Más dulce de leche, virutas de chocolate negro, galletas de alfajor desmigadas (opcional)"
        ],
        steps: [
            "Prepara el café, mézclalo con el ron y déjalo enfriar.",
            "Monta la nata con el azúcar glas. Añade el mascarpone y el dulce de leche con movimientos envolventes.",
            "Pasa los bizcochos por el café y monta una capa en tu molde o vasitos.",
            "Pon una capa de crema, luego cucharaditas de dulce de leche. Repite con bizcochos, más crema y más dulce de leche.",
            "Corona con virutas de chocolate, un chorrito de dulce de leche y opcionalmente, un alfajor.",
            "Refrigera al menos 4 horas, o toda la noche si puedes aguantar."
        ],
        natiTip: "Para que el dulce de leche se funda mejor, caliéntalo 10 segundos en el microondas y viértelo con una cucharita. Creará capas ocultas de placer.",
        variations: [
            "Sin alcohol, puedes usar esencia de ron o nada.",
            "Para una versión más cremosa, añade queso crema a la mezcla.",
            "Sustituye las soletillas por galletas de maicena para un toque más argentino."
        ],
        accompanimentSuggestions: [
            { text: "Café con hielo y toque de canela", href: "#" },
            { text: "Un fernet con cola, si te va el rollo argento.", href: "#" }
        ],
        prepTime: "25 min + 4h frío",
        difficulty: "Fácil",
        servings: "6-8 vasitos",
        href: "/recipes/alfajormisu",
        dataAiHint: "alfajor tiramisu",
        publishedAt: "2025-06-28"
    },
    {
        id: 'higosmisu',
        title: "Higosmisú™ – Capas de placer con higos al horno, miel y crujiente de avena",
        quote: "No todos los placeres se comparten. Este es uno de ellos.",
        description: "El Higosmisú™ es un postre sin prisas, de esos que se saborean en silencio. Aquí manda la fruta asada, la miel de tomillo y ese contraste entre lo cremoso y lo crujiente que te desmonta por dentro sin pedir permiso.",
        image: "https://natirecetascaseras.wordpress.com/wp-content/uploads/2025/06/higosmisue284a2-e28093-capas-de-placer-con-higos-al-horno-miel-y-crujiente-de-avena-3.jpg",
        image2: "https://natirecetascaseras.wordpress.com/wp-content/uploads/2025/06/higosmisue284a2-e28093-capas-de-placer-con-higos-al-horno-miel-y-crujiente-de-avena.jpg",
        tags: ["Postres", "La familia misú", "Fruta"],
        ingredients: [
          "Para los higos asados: 8 higos frescos maduros, 2 cucharadas de miel (de tomillo o romero), 1 ramita de tomillo fresco, 1 cucharadita de mantequilla, 15 ml de licor de nuez o brandy (opcional)",
          "Para la crema: 250 g de queso mascarpone, 3 yemas de huevo, 3 claras montadas a punto de nieve, 100 g de azúcar, 1 cucharadita de extracto de vainilla",
          "Para la base crujiente: 100 g de galletas de avena crujientes",
          "Para el topping: Higos frescos o secos, Almendras laminadas o nueces picadas"
        ],
        steps: [
          "Asa los higos: Parte los higos y colócalos en una fuente. Añade miel, mantequilla y tomillo. Hornea a 180°C durante 20-25 min. Si usas licor, añádelo al sacar del horno.",
          "Prepara la crema: Bate las yemas con el azúcar. Añade el mascarpone y la vainilla. Incorpora las claras montadas con movimientos envolventes.",
          "Tritura las galletas de forma irregular para el crujiente.",
          "Monta los vasitos: Alterna capas de galleta, crema e higos asados troceados. Termina con una capa de crema.",
          "Refrigera al menos 4 horas (ideal toda la noche).",
          "Decora con higos frescos y almendras antes de servir."
        ],
        natiTip: "Si los higos no están muy maduros, macéralos 1 hora con miel y una pizca de sal para intensificar su sabor.",
        variations: [
            "Prepara una opción vegana sin huevos usando queso crema vegano, nata vegetal y agar-agar para dar firmeza a la crema.",
            "Funciona de maravilla sin licor, pero un toque de Pedro Ximénez le da un punto especial.",
        ],
        accompanimentSuggestions: [
          { text: "Café con leche espumoso o té negro especiado", href: "#" },
          { text: "Un vino dulce frío o copa de licor", href: "#" }
        ],
        prepTime: "45 min + 4h frío",
        difficulty: "Media",
        servings: "4-6 vasitos",
        href: "/recipes/higosmisu",
        dataAiHint: "fig tiramisu",
        publishedAt: "2025-06-26"
    },
    {
        id: 'chocochufamisu',
        title: "ChocoChufamisú™ — El tiramisú que mezcla chufa y chocolate",
        quote: "Donde hay chufa y chocolate, sobran las excusas… y falta la cuchara.",
        description: "Un tiramisú diferente con crema de chufa natural, cacao intenso y trozos de brownie crujiente. Un postre original y delicioso para los amantes del chocolate y la chufa.",
        image: "https://natirecetascaseras.wordpress.com/wp-content/uploads/2025/06/chocochufamisue284a2-e28094-el-tiramisu-que-mezcla-chufa-y-chocolate-con-tropezones-crunchy-1.jpg",
        image2: "https://natirecetascaseras.wordpress.com/wp-content/uploads/2025/06/chocochufamisue284a2-e28094-el-tiramisu-que-mezcla-chufa-y-chocolate-con-tropezones-crunchy.jpg",
        tags: ["Postres", "La familia misú", "Chocolate"],
        ingredients: [
          "250 ml de leche de chufa natural",
          "200 g de queso mascarpone",
          "3 huevos grandes (separar yemas y claras)",
          "100 g de azúcar blanco",
          "2 cucharadas de cacao en polvo sin azúcar",
          "100 g de brownie troceado",
          "200 g de bizcochos de soletilla",
          "100 ml de café espresso frío",
          "Cacao en polvo y chocolate rallado para decorar"
        ],
        steps: [
          "Prepara la crema de chufa: Mezcla la leche de chufa, el mascarpone y el cacao. Deja reposar en la nevera 30 minutos.",
          "Monta las claras a punto de nieve y resérvalas.",
          "Bate las yemas con el azúcar hasta que blanqueen.",
          "Incorpora las yemas a la crema de chufa y luego añade las claras montadas con movimientos envolventes.",
          "Moja los bizcochos en el café (puedes añadir un chorrito de Amaretto o ron).",
          "Monta en capas: bizcochos, crema y trocitos de brownie. Repite y termina con crema.",
          "Refrigera al menos 4 horas.",
          "Decora con cacao y virutas de chocolate antes de servir."
        ],
        natiTip: "Deja reposar la mezcla de leche de chufa y mascarpone en la nevera al menos 30 minutos antes de usarla. Los sabores se fusionan mejor y la crema queda más firme y sedosa.",
        variations: [
            "Añade un chorrito de licor (Amaretto o ron) al café para un toque adulto.",
        ],
        accompanimentSuggestions: [
          { text: "Un café espresso o con leche", href: "#" },
          { text: "Un licor suave como Amaretto o Baileys", href: "#" }
        ],
        prepTime: "40 min + 4h frío",
        difficulty: "Media",
        servings: "4-6 vasitos",
        href: "/recipes/chocochufamisu",
        dataAiHint: "tigernut chocolate tiramisu",
        publishedAt: "2025-06-26"
    },
     {
        id: 'misuloco',
        title: "Misúloco™ – El caos perfecto: café, cacao, dulce de leche y tropezones de galleta",
        quote: "No es tiramisú, es Misúloco. Para los puristas que se ofenden: relax, aquí solo se rompe la norma y se come con placer.",
        description: "Cuando no sabes si quieres postre o merendar galletas, llega el Misúloco™. Este tiramisú gamberro lleva café cargado, cacao oscuro, dulce de leche y galletas trituradas. No es elegante, no es fino, es un desmadre dulce, y por eso lo vas a amar.",
        image: "https://natirecetascaseras.wordpress.com/wp-content/uploads/2025/06/misulocoe284a2-e28093-el-caos-perfecto-cafe-cacao-dulce-de-leche-y-tropezones-de-galleta.jpg",
        image2: "https://natirecetascaseras.wordpress.com/wp-content/uploads/2025/06/misulocoe284a2-e28093-el-caos-perfecto-cafe-cacao-dulce-de-leche-y-tropezones-de-galleta-1.jpg",
        tags: ["Postres", "La familia misú", "Dulce de Leche"],
        ingredients: [
          "200 g de bizcochos de soletilla",
          "250 ml de café fuerte frío (con un chorrito de ron o amaretto opcional)",
          "2 cucharadas de cacao puro sin azúcar",
          "300 ml de nata para montar",
          "250 g de queso mascarpone",
          "120 g de dulce de leche",
          "3 cucharadas de azúcar (opcional)",
          "100 g de galletas tipo María o Digestive para los tropezones",
          "Pizca de sal y canela para los tropezones (opcional)"
        ],
        steps: [
          "Deja el café enfriar, con licor si lo usas.",
          "Monta la nata con el azúcar, luego mezcla suavemente con el mascarpone y el dulce de leche.",
          "Machaca las galletas para los tropezones, añadiendo sal y canela si quieres.",
          "Moja los bizcochos en el café y haz una capa base.",
          "Cubre con crema, tropezones de galleta y cacao espolvoreado. Repite las capas.",
          "Termina con cacao y más tropezones. Refrigera al menos 4 horas."
        ],
        natiTip: "Monta las capas como te dé la gana. El orden es opcional cuando el sabor es el rey. ¡Hazlo como te lo pida el cuerpo!",
        variations: [
            "Hazlo con galletas Oreo y chispas de chocolate.",
            "Sustituye el dulce de leche por crema de cacahuete o Nutella.",
            "Usa bizcocho de chocolate en lugar de soletillas y ya explota todo."
        ],
        accompanimentSuggestions: [
          { text: "Un café frío con leche condensada", href: "#" },
          { text: "Una copa de licor de café", href: "#" }
        ],
        prepTime: "20 min + 4h frío",
        difficulty: "Fácil",
        servings: "4-5 vasitos",
        href: "/recipes/misuloco",
        dataAiHint: "chaotic tiramisu",
        publishedAt: "2025-06-25"
    },
    {
        id: 'popcornmisu',
        title: "Popcornmisú™: el tiramisú de palomitas",
        quote: "Es crujiente, es de cine… y sí, es by Nati™, no de Pinterest.",
        description: "Bizcochos blanditos bañados en leche con caramelo, una crema suave de nata con vainilla, y encima, un topping de palomitas dulces y saladas que suena al morder. Es una experiencia multisensorial: textura, sabor, sonido y risas.",
        image: "https://natirecetascaseras.wordpress.com/wp-content/uploads/2025/06/f09f8dbf-popcornmisue284a2-el-tiramisu-de-palomitas-que-se-come-con-cuchara-y-con-banda-sonora-1.jpg",
        image2: "https://natirecetascaseras.wordpress.com/wp-content/uploads/2025/06/f09f8dbf-popcornmisue284a2-el-tiramisu-de-palomitas-que-se-come-con-cuchara-y-con-banda-sonora.jpg",
        tags: ["Postres", "La familia misú"],
        ingredients: [
          "Para mojar los bizcochos: 150 ml de leche, 2 cucharadas de sirope de caramelo líquido, 1 pizca de sal",
          "Para la crema: 250 ml de nata para montar, 2 cucharadas de azúcar glas, 1 cucharadita de extracto de vainilla, 100 g de queso crema",
          "Para montar: 1 paquete de bizcochos de soletilla, Palomitas dulces y saladas, Caramelo líquido para decorar"
        ],
        steps: [
          "Prepara la leche con caramelo mezclando la leche, el sirope y la sal. Reserva fría.",
          "Monta la crema: bate la nata con el azúcar y la vainilla. Añade el queso crema y bate hasta que esté cremosa.",
          "Moja los bizcochos en la leche con caramelo y colócalos en vasitos o una fuente.",
          "Cubre con la crema. Repite si haces dos capas.",
          "Enfría mínimo 3 horas.",
          "Decora justo antes de servir con palomitas y un chorrito de caramelo líquido."
        ],
        natiTip: "Para que las palomitas no se humedezcan, ponlas justo antes de servir. Y si quieres que crujan aún más, tuéstalas 3 minutos en sartén seca con una pizca de sal y azúcar moreno.",
        variations: [
            "Añade trozos de chocolate blanco entre capas.",
            "Usa palomitas de sabores (chocolate, cheddar, especiadas…).",
            "Sustituye el queso crema por mascarpone si te va lo denso."
        ],
        accompanimentSuggestions: [
          { text: "Refresco clásico (cola, limón, naranja)", href: "#" },
          { text: "Malteada de vainilla o batido frío", href: "#" }
        ],
        prepTime: "15 min + 3h frío",
        difficulty: "Fácil",
        servings: "4 vasitos",
        href: "/recipes/popcornmisu",
        dataAiHint: "popcorn tiramisu",
        publishedAt: "2025-06-24"
    },
    {
        id: 'limomisu',
        title: "Limomisú™: el tiramisú de limón y yogur",
        quote: "No lo busques en Pinterest, que ahí no nació.",
        description: "El Limomisú™ es una creación original con crema suave de yogur con ralladura cítrica, bizcochos mojados en limonada casera y ese frescor que te pega en la cara como una manguera en agosto. Ligero, rápido y sin horno.",
        image: "https://natirecetascaseras.wordpress.com/wp-content/uploads/2025/06/limomisue284a2-el-tiramisu-de-limon-y-yogur-que-refresca-mas-que-una-ducha-en-el-campof09f8d8b-1.jpg",
        image2: "https://natirecetascaseras.wordpress.com/wp-content/uploads/2025/06/limomisue284a2-el-tiramisu-de-limon-y-yogur-que-refresca-mas-que-una-ducha-en-el-campof09f8d8b.jpg",
        tags: ["Postres", "La familia misú", "Limón", "Yogur", "Verano"],
        ingredients: [
          "Para la limonada: 150 ml de zumo de limón natural, 100 ml de agua fría, 2 cucharadas de azúcar",
          "Para la crema: 300 g de yogur griego, 200 ml de nata para montar, 3 cucharadas de azúcar glas o miel, Ralladura de 1 limón",
          "Para montar: 1 paquete de bizcochos de soletilla, Ralladura de limón o rodajas para decorar"
        ],
        steps: [
          "Haz la limonada mezclando el zumo, agua y azúcar.",
          "Monta la nata bien fría hasta picos suaves.",
          "Prepara la crema: mezcla el yogur, azúcar/miel y la ralladura. Añade la nata montada con movimientos envolventes.",
          "Moja los bizcochos en la limonada y monta capas de bizcocho y crema.",
          "Refrigera al menos 4 horas.",
          "Decora con ralladura o una rodajita de limón antes de servir."
        ],
        natiTip: "¿Modo verano extremo? Congélalo 1 horita antes de servir. Queda como un semifrío cítrico que te cambia el humor.",
        variations: [
            "Haz una versión con alcohol cambiando 50ml de agua por Limoncello, Vodka o Ginebra cítrica.",
            "Usa mascarpone en lugar de yogur para una versión más densa.",
            "Añade semillas de amapola para una textura divertida."
        ],
        accompanimentSuggestions: [
          { text: "Un chupito de limoncello", href: "#" },
          { text: "Té helado de limón y menta", href: "#" }
        ],
        prepTime: "20 min + 4h frío",
        difficulty: "Fácil",
        servings: "4 vasitos",
        href: "/recipes/limomisu",
        dataAiHint: "lemon tiramisu",
        publishedAt: "2025-06-20"
    },
    {
        id: 'pinamisu-tiramisu-casero-pina-colada',
        title: "Piñamisú™ en Vasito: Tiramisú Casero con Piña Colada",
        quote: "Tiramisú tropical en vasito, con piña natural, coco cremoso y un chorrito de ron. Un postre casero, fresco y descarado que te lleva directo al Caribe (sin pasar por aduanas).",
        description: "Prepárate para flipar con este Tiramisú de Piña Colada en vasito, un postre que es como unas vacaciones en el Caribe, pero sin tener que moverte del sofá. Cremoso, fresquito, con un toque tropical que te va a enamorar al primer bocado y ese puntito canalla gracias al ron blanco (que si quieres, también lo puedes quitar y sigue siendo gloria bendita). Perfecto para quedar como un chef de nivel, pero sin complicarte la vida, y además, súper fotogénico para petarlo en Instagram. ¿Quién dijo que el tiramisú tenía que ser aburrido y clásico? Aquí rompemos las reglas y le damos caña al verano con sabor a piña y coco.",
        image: "https://natirecetascaseras.wordpress.com/wp-content/uploads/2025/06/tiramisu-de-pina-colada-en-vasito-el-postre-que-no-llevarias-a-la-iglesia-pero-querrias-cada-domingo.jpeg",
        image2: "https://natirecetascaseras.wordpress.com/wp-content/uploads/2025/06/unos-150-ml-mililitros-de-capacidad-por-vasito.jpeg",
        tags: ["Postres", "La familia misú", "Fruta", "Verano", "Fácil"],
        ingredients: [
            "200 g de queso mascarpone",
            "200 ml de nata para montar (crema de leche)",
            "100 g de azúcar",
            "150 g de piña fresca en trozos",
            "50 ml de ron blanco (opcional)",
            "1 cucharadita de esencia de vainilla",
            "12 bizcochos de soletilla (ladyfingers)",
            "100 ml de zumo de piña natural",
            "Coco rallado para decorar",
            "Rodajitas de piña o trocitos para decorar"
        ],
        steps: [
            "Tritura la piña fresca hasta hacer un puré. Si quieres, mezcla con el ron blanco y reserva.",
            "En un bol, bate la nata con el azúcar y la esencia de vainilla hasta que monte bien, que quede firme pero cremosa.",
            "Añade el mascarpone poco a poco a la nata montada, integrando con movimientos suaves para que no se baje la mezcla.",
            "Empapa ligeramente los bizcochos de soletilla en zumo de piña. Ojo, que no se empapen demasiado para que no se deshagan.",
            "En cada vasito, coloca una capa de bizcochos empapados, una capa de crema de mascarpone con piña y repite hasta llenar (2-3 capas).",
            "Termina con crema y decora con coco rallado y trocitos o rodajas de piña.",
            "Refrigera al menos 3 horas (mejor de un día para otro)."
        ],
        variations: [
            "Si prefieres sin alcohol, sustituye el ron por más zumo de piña o un poco de agua de coco.",
            "Añade un poco de ralladura de lima para un toque ácido y fresco extra.",
            "Cambia la piña por mango para un tiramisú aún más tropical.",
            "Para los más golosos, espolvorea cacao puro antes de servir."
        ],
        prepTime: "20 min + 3h frío",
        difficulty: "Fácil",
        servings: "4 personas",
        href: "/recipes/pinamisu-tiramisu-casero-pina-colada",
        dataAiHint: "pina colada tiramisu",
        publishedAt: "2025-06-20"
    },
    {
        id: 'tiramisu-de-granada-y-naranja',
        title: "Tiramisú de Granada y Naranja: Un Postre Sofisticado",
        quote: "Una versión del clásico italiano que combina la cremosidad del mascarpone con la dulzura de la granada, el toque cítrico de la naranja y un sutil aroma especiado.",
        description: "¿Buscas sorprender a tus invitados con un postre sofisticado y lleno de sabor? Este tiramisú de granada y naranja es la respuesta. Una versión del clásico italiano que combina la cremosidad del mascarpone con la dulzura de la granada, el toque cítrico de la naranja y un sutil aroma especiado. Ideal para celebraciones especiales o para darte un capricho con un postre diferente y exquisito.",
        image: "https://natirecetascaseras.wordpress.com/wp-content/uploads/2025/05/gemini_generated_image_o7oq23o7oq23o7oq.jpeg",
        image2: "https://natirecetascaseras.wordpress.com/wp-content/uploads/2025/05/gemini_generated_image_esh5b6esh5b6esh5.jpeg",
        tags: ["Postres", "La familia misú", "Fruta", "Naranja"],
        ingredients: [
            "Para la Crema de Mascarpone: 250g de queso mascarpone frío, 200ml de nata para montar (crema de leche, muy fría, con mínimo 35% de grasa), 3-4 cucharadas de azúcar glas (o al gusto), 1 cucharadita de extracto de vainilla, La ralladura de 1 naranja grande",
            "Para la Base y el Sabor a Granada: 500ml de zumo de granada natural (recién exprimido o de buena calidad), 12-16 bizcochos de soletilla (ladyfingers), 2 cucharadas de licor de naranja (opcional), 1 cucharadita de canela en polvo (opcional)",
            "Para Decorar: 1 granada grande (los granos), Cacao en polvo sin azúcar, Ralladura de naranja"
        ],
        steps: [
            "Prepara el Zumo de Granada: Si usas granadas frescas, exprímelas para obtener el zumo. Mézclalo con el licor de naranja (si lo usas) y la canela (si la usas). Reserva.",
            "Prepara la Crema de Mascarpone: En un bol grande, bate la nata para montar muy fría con el azúcar glas hasta que esté firme y forme picos suaves. En otro bol, remueve suavemente el queso mascarpone para ablandarlo. Incorpora el extracto de vainilla y la ralladura de naranja al mascarpone. Mezcla bien. Añade la nata montada al mascarpone en dos o tres adiciones, mezclando con movimientos suaves y envolventes.",
            "Monta los Vasitos: Sumerge rápidamente los bizcochos de soletilla en el zumo de granada y coloca una capa en el fondo. Cubre los bizcochos con una capa de crema de mascarpone. Espolvorea una capa de granos de granada. Repite las capas. Termina con una capa de crema.",
            "Enfría y Decora: Cubre los vasitos y refrigera durante al menos 4 horas (idealmente toda la noche). Justo antes de servir, espolvorea cacao en polvo y decora con más granos de granada y ralladura de naranja."
        ],
        prepTime: "25 min + 4h de frío",
        difficulty: "Fácil",
        servings: "4-6 vasitos",
        href: "/recipes/tiramisu-de-granada-y-naranja",
        dataAiHint: "pomegranate orange tiramisu",
        publishedAt: '2025-06-16'
    },
    {
        id: 'tiramisu-de-ciruelas',
        title: "Tiramisú de Ciruelas: Un Postre Innovador y Delicioso",
        quote: "Prepárate para una experiencia de sabor inesperada con esta deliciosa y sofisticada versión del tiramisú.",
        description: "Dejamos atrás el café para abrazar la dulzura y el ligero toque ácido de las ciruelas moradas, realzadas por la calidez especiada del anís estrellado y la cremosidad inigualable del mascarpone. Este postre en vasitos es perfecto para aprovechar la temporada de ciruelas, para una ocasión especial o simplemente para deleitarte con un bocado lleno de color y sabor.",
        image: "https://natirecetascaseras.wordpress.com/wp-content/uploads/2025/05/gemini_generated_image_lwi9jplwi9jplwi9.jpeg",
        image2: "https://natirecetascaseras.wordpress.com/wp-content/uploads/2025/05/gemini_generated_image_y9m4i6y9m4i6y9m4.jpeg",
        tags: ["Postres", "La familia misú", "Fruta"],
        ingredients: [
          "Para la Crema de Mascarpone: 250g de queso mascarpone frío, 200ml de nata para montar, 3-4 cucharadas de azúcar glas, 1 cucharadita de extracto de vainilla",
          "Para el Compota y Jugo de Ciruelas: 500g de ciruelas moradas maduras, 2-3 cucharadas de azúcar, 50ml de agua, 1 anís estrellado, 1 cucharada de brandy o licor de ciruela (opcional)",
          "Para la Base: 12-16 bizcochos de soletilla",
          "Para Decorar: Granos de ciruela fresca, canela en polvo o azúcar glas, hojas de menta fresca"
        ],
        steps: [
          "Prepara la Compota de Ciruelas: Lava, deshuesa y trocea las ciruelas. Cocina con azúcar, agua y anís estrellado a fuego medio-bajo durante 10-15 minutos. Retira el anís y deja enfriar. Si usas licor, añádelo al final.",
          "Prepara la Crema de Mascarpone: Bate la nata con el azúcar glas. Aparte, ablanda el mascarpone con la vainilla. Incorpora la nata al mascarpone con movimientos envolventes.",
          "Monta los Vasitos: Moja los bizcochos en el jugo de la compota y pon una capa. Cubre con crema de mascarpone, luego una capa de compota. Repite las capas, terminando con crema.",
          "Enfría y Decora: Refrigera al menos 4 horas. Antes de servir, decora con ciruela fresca, canela o azúcar glas y menta."
        ],
        href: "/recipes/tiramisu-de-ciruelas",
        publishedAt: "2025-06-08",
        dataAiHint: "plum tiramisu",
    },
    {
        id: 'tiramisandia',
        title: "Tiramisandía™ – Tiramisú de sandía y lima",
        quote: "La combinación perfecta entre la cremosidad del mascarpone, la dulzura jugosa de la sandía y un toque cítrico y vibrante de lima.",
        description: "Olvídate del café y el cacao por un momento y déjate seducir por esta refrescante reinterpretación de un clásico: nuestro Tiramisú de Sandía y Lima en vasitos. Es la combinación perfecta entre la cremosidad del mascarpone, la dulzura jugosa de la sandía y un toque cítrico y vibrante de lima que lo eleva a otro nivel. Ideal para los días cálidos o como un postre ligero y original para cualquier ocasión especial.",
        image: "https://natirecetascaseras.wordpress.com/wp-content/uploads/2025/05/gemini_generated_image_ga86eoga86eoga86.jpeg",
        image2: "https://natirecetascaseras.wordpress.com/wp-content/uploads/2025/05/gemini_generated_image_hpj2y0hpj2y0hpj2.jpeg",
        tags: ["Postres", "La familia misú", "Fruta", "Verano"],
        ingredients: [
          "Para la Crema de Mascarpone: 250g de queso mascarpone frío, 200ml de nata para montar, 3-4 cucharadas de azúcar glas, 1 cucharadita de extracto de vainilla, La ralladura de 1/2 lima",
          "Para la Base y el Sabor a Sandía: 500g de sandía, 12-16 bizcochos de soletilla, 2 cucharadas de ron blanco o licor de frutas (opcional), 1 cucharada de zumo de lima recién exprimido",
          "Para Decorar: Hojas de menta fresca, bolitas o cubos de sandía"
        ],
        steps: [
          "Prepara la Sandía: Corta la sandía en cubos o bolitas. Licúa parte de la sandía para obtener un jugo, cuélalo y mézclalo con zumo de lima y ron (opcional).",
          "Prepara la Crema de Mascarpone: Monta la nata con el azúcar glas. Aparte, ablanda el mascarpone con la vainilla y la ralladura de lima. Incorpora la nata con movimientos envolventes.",
          "Monta los Vasitos: Moja los bizcochos en el jugo de sandía y pon una capa. Cubre con crema, luego con cubos de sandía. Repite las capas terminando con crema.",
          "Enfría y Decora: Refrigera al menos 4 horas. Antes de servir, decora con menta y más sandía."
        ],
        href: "/recipes/tiramisandia",
        publishedAt: "2025-06-07",
        dataAiHint: "watermelon tiramisu"
    },
    {
        id: 'cerezamisu-tiramisu-canalla',
        title: "Cerezamisú™ – Tiramisú Canalla con Cerezas Asadas al Brandy y Bizcocho de Cacao",
        quote: "Lleva brandy, cerezas calientes y un plan muy claro: que mojes el bizcocho y no preguntes nada.",
        description: "Este no es el típico tiramisú que te sonríe desde la vitrina. El Cerezamisú™ viene con historia: cerezas jugosas asadas al brandy, mascarpone suave como una caricia y bizcocho de cacao que se deshace en la boca… y en los recuerdos. Un postre con carácter, pasión y un final feliz (garantizado o cucharazo limpio).",
        image: "https://natirecetascaseras.wordpress.com/wp-content/uploads/2025/06/cerezamisue284a2-e28093-tiramisu-canalla-con-cerezas-asadas-al-brandy-y-bizcocho-de-cacao-1.jpg",
        image2: "https://natirecetascaseras.wordpress.com/wp-content/uploads/2025/06/cerezamisue284a2-e28093-tiramisu-canalla-con-cerezas-asadas-al-brandy-y-bizcocho-de-cacao.jpg",
        tags: ["Postres", "La familia misú", "Fruta"],
        ingredients: [
            "Para las cerezas asadas: 300 g de cerezas deshuesadas, 2 cucharadas de azúcar moreno, 2 cucharadas de brandy (o ron oscuro), ½ cucharadita de canela, Ralladura de ½ limón",
            "Para la crema: 250 g de mascarpone, 200 ml de nata para montar (mínimo 35% MG), 2 yemas de huevo, 60 g de azúcar, 1 cucharadita de extracto de vainilla",
            "Para montar: Bizcochos de cacao blanditos (tipo soletilla o brownie en tiras), Cacao en polvo para espolvorear, Cerezas frescas para decorar (opcional)"
        ],
        steps: [
            "Asa las cerezas: En una sartén, pon las cerezas con el azúcar, la canela y el brandy. Cocina a fuego medio 10 minutos hasta que suelten jugo y se forme un almíbar espeso. Añade la ralladura de limón. Deja enfriar.",
            "Prepara la crema: Bate las yemas con el azúcar hasta que blanqueen. Añade el mascarpone y la vainilla y mezcla suave. Aparte, monta la nata bien fría y añade a la mezcla con movimientos envolventes.",
            "Monta los vasitos: En el fondo, pon trozos de bizcocho y báñalos con un poco del jugo de las cerezas. Añade una capa de crema, otra de cerezas asadas, otra de crema. Termina con cacao en polvo tamizado.",
            "Refrigera mínimo 4 horas. Lo ideal es dejarlo reposar toda la noche para que se ponga meloso y cañero.",
            "Decora antes de servir: Con más cacao y una cereza con rabito, que aquí venimos a lucir."
        ],
        natiTip: "¿Quieres subirlo de nivel? Añade una cucharada de chocolate negro rallado entre capas. El contraste con la cereza asada te va a sacar una lágrima… de placer.",
        accompanimentSuggestions: [
            { text: "Un vasito de vermut rojo bien frío", href: "#" },
            { text: "Un café solo con hielo", href: "#" }
        ],
        prepTime: "25 min + 4h frío",
        difficulty: "Fácil",
        servings: "6 vasitos",
        href: "/recipes/cerezamisu-tiramisu-canalla",
        dataAiHint: "cherry brandy tiramisu",
        publishedAt: "2025-07-02"
    },
    {
        id: 'bananamisu-tiramisu-platano',
        title: "Bananamisú™: el tiramisú que te pone plátano y sabor en cada capa",
        quote: "Cremoso, dulce y con alma tropical… y sí, es by Nati™, no de Pinterest.",
        description: "El Bananamisú™ es el hermanito tropical y dulce que no sabías que necesitabas. Plátanos maduros, crema de yogur o mascarpone con un toque de vainilla y esas chips crujientes que hacen que cada cucharada sea una fiesta para el paladar. ¿Quieres un postre fácil, sin complicaciones y con un toque que recuerda a la playa? Aquí lo tienes.",
        image: "https://natirecetascaseras.wordpress.com/wp-content/uploads/2025/06/bananamisue284a2-el-tiramisu-que-te-pone-platano-y-sabor-en-cada-capaf09f8d8c-1.jpg",
        image2: "https://natirecetascaseras.wordpress.com/wp-content/uploads/2025/06/bananamisue284a2-el-tiramisu-que-te-pone-platano-y-sabor-en-cada-capaf09f8d8c.jpg",
        tags: ["Postres", "La familia misú", "Fruta", "Fácil"],
        ingredients: [
            "3 plátanos maduros (pero firmes)",
            "250 g de queso mascarpone o yogur griego natural",
            "2 cucharadas de azúcar glas",
            "1 cucharadita de esencia de vainilla",
            "100 ml de leche (puede ser de vaca o vegetal)",
            "1 paquete de bizcochos de soletilla",
            "Chips de plátano crujientes (puedes comprarlas o hacerlas tú)",
            "Cacao en polvo para espolvorear (opcional)"
        ],
        steps: [
            "Corta los plátanos en rodajas finas y resérvalos.",
            "Prepara la crema: bate el queso mascarpone o yogur con el azúcar glas y la esencia de vainilla hasta que quede suave.",
            "Monta el bananamisú: Baña los bizcochos con la leche (que no estén demasiado mojados).",
            "En la base del vasito pon una capa de bizcochos bañados.",
            "Añade una capa de crema.",
            "Pon unas rodajas de plátano encima.",
            "Repite el proceso hasta llenar el vasito (2 capas suelen quedar perfectas).",
            "Termina con chips de plátano crujientes y, si quieres, espolvorea un poco de cacao para contraste.",
            "Enfría mínimo 3 horas en la nevera para que tome cuerpo."
        ],
        natiTip: "Para que los plátanos no se oxiden ni se pongan feos: pásalos por un poco de zumo de limón antes de montarlos. Así mantienen su color y sabor intactos.",
        variations: [
            "Usa yogur griego natural para una versión más ligera.",
            "Cambia la leche por leche de coco para más tropicalidad.",
            "Añade un toque de ron o licor de plátano para la versión adulto."
        ],
        accompanimentSuggestions: [
            { text: "Un cóctel Piña Colada", href: "#" },
            { text: "Galletas de coco", href: "#" },
            { text: "Café frío con hielo", href: "#" }
        ],
        prepTime: "20 min + 3h frío",
        difficulty: "Fácil",
        servings: "4 vasitos",
        href: "/recipes/bananamisu-tiramisu-platano",
        dataAiHint: "banana tiramisu",
        publishedAt: "2025-07-03"
    },
    {
        id: 'misu-dragon-postre-con-fuego',
        title: "Misú Dragón™ — Postre con fuego: cacao, chile y dulce de leche para valientes",
        quote: "No es tiramisú, es fuego dulce con actitud. ¿Te atreves a probarlo?",
        description: "¿Quieres un postre que te saque de la rutina y te ponga una sonrisa pícara? Aquí tienes el Misú Dragón™, mi creación rebelde que combina el poder del cacao con un toque de chile picante que te despierta hasta el alma. No esperes el típico tiramisú sin alma: este es un golpe directo al paladar.",
        image: "https://natirecetascaseras.wordpress.com/wp-content/uploads/2025/06/misu-dragone284a2-e28094-postre-con-fuego-cacao-chile-y-dulce-de-leche-para-valientes-1.jpg",
        image2: "https://natirecetascaseras.wordpress.com/wp-content/uploads/2025/06/misu-dragone284a2-e28094-postre-con-fuego-cacao-chile-y-dulce-de-leche-para-valientes.jpg",
        tags: ["Postres", "La familia misú", "Dulce de Leche", "Picante"],
        ingredients: [
            "200 g de bizcochos de soletilla",
            "250 ml de café fuerte frío",
            "50 ml de mezcal",
            "2 cucharadas de cacao puro sin azúcar",
            "1/2 cucharadita de chile chipotle en polvo",
            "300 ml de nata para montar (mínimo 35% MG)",
            "250 g de queso mascarpone",
            "120 g de dulce de leche",
            "3 cucharadas de azúcar (opcional)",
            "100 g de almendras",
            "2 cucharadas de azúcar para caramelizar",
            "1 cucharadita de chile en polvo para las almendras (opcional)",
            "Mermelada casera de mango y chile (opcional, 3-4 cucharadas)",
            "Nibs de cacao para decorar",
            "Una pizca de sal"
        ],
        steps: [
            "Prepara el café con mezcal: Haz un café bien fuerte y déjalo enfriar. Mézclalo con el mezcal y reserva.",
            "Almendras caramelizadas con chile: Pon las almendras en una sartén con el azúcar y el chile en polvo. Tuesta y carameliza hasta que estén crujientes. Reserva y deja enfriar.",
            "Montar la nata y mezclar la crema: Monta la nata bien fría con el azúcar (si usas). Con cuidado, mezcla suavemente el mascarpone y el dulce de leche.",
            "Prepara el cacao picante: Mezcla el cacao con el chile chipotle en polvo y reserva.",
            "Mojar los bizcochos: Mete los bizcochos un segundo en la mezcla de café y mezcal.",
            "Montaje en capas: Pon una capa de bizcochos en el fondo. Si usas, añade una fina capa de mermelada de mango con chile. Cubre con crema. Espolvorea cacao con chile y añade almendras caramelizadas.",
            "Repetir las capas, terminando con crema y almendras.",
            "Añade nibs de cacao y una pizca de chile en polvo en la última capa.",
            "Enfriar mínimo 4 horas, mejor de un día para otro."
        ],
        natiTip: "Si quieres darle un giro más loco, prueba a añadir unas gotas de humo líquido a la nata antes de montarla. Te juro que es un viaje directo al infierno gourmet.",
        prepTime: "30 min + 4h frío",
        difficulty: "Media",
        servings: "6-8 vasitos",
        href: "/recipes/misu-dragon-postre-con-fuego",
        dataAiHint: "spicy chocolate tiramisu",
        publishedAt: "2025-07-04"
    },
    {
        id: 'canape-el-serrano-se-va-de-farra',
        title: "Canapé “El Serrano se Va de Farra”",
        quote: "Porque el jamón serrano está para lucirse, no para aburrirse.",
        description: "Un canapé con pan crujiente, crema suave de aguacate con limón, virutas de jamón serrano y ralladura de lima, coronado con almendras tostadas picadas y un chorrito de aceite de oliva virgen extra. Fresco, vibrante y con un toque español que hará bailar hasta al más soso del aperitivo navideño.",
        image: "https://natirecetascaseras.wordpress.com/wp-content/uploads/2025/07/canape-el-serrano-se-va-de-farra.jpg",
        image2: "https://natirecetascaseras.wordpress.com/wp-content/uploads/2025/07/canape-el-serrano-se-va-de-farra-1.jpg",
        tags: ["Aperitivos", "Navidad", "Jamón Serrano", "Canapés Salados"],
        ingredients: [
            "12 rebanadas finas de pan rústico o baguette",
            "1 aguacate maduro",
            "Zumo de ½ limón",
            "Ralladura de ½ lima (o limón)",
            "Sal y pimienta negra al gusto",
            "6 lonchas de jamón serrano en tiras finas",
            "10-12 almendras tostadas, picadas groseramente",
            "Aceite de oliva virgen extra",
            "Hojas de cilantro o perejil para decorar (opcional)"
        ],
        steps: [
            "Tostar las rebanadas de pan en horno a 180ºC durante 5-7 minutos con un chorrito de aceite de oliva hasta que queden doradas y crujientes.",
            "Machacar el aguacate en un cuenco con el zumo de limón, sal y pimienta negra hasta obtener una crema untuosa.",
            "Untar cada tostada con una capa generosa de crema de aguacate.",
            "Colocar las virutas de jamón serrano encima de forma que queden con volumen.",
            "Añadir ralladura de lima para frescor y aroma.",
            "Esparcir las almendras tostadas picadas y, si deseas, decorar con una hojita de cilantro o perejil.",
            "Servir inmediatamente para mantener el crujiente del pan."
        ],
        natiTip: "Si quieres un toque diferente, añade unas gotas de aceite picante casero al aguacate antes de untar, o un hilo de miel sobre el jamón serrano justo antes de servir para un contraste dulce-salado que enamora.",
        accompanimentSuggestions: [
            { text: "Copa de cava brut bien frío", href: "#"},
            { text: "Vermú blanco con una rodaja de lima", href: "#"}
        ],
        servings: "12 unidades",
        href: "/recipes/canape-el-serrano-se-va-de-farra",
        dataAiHint: "serrano ham canape",
        publishedAt: "2025-08-27"
    },
    {
        id: 'nuggets-caseros-crujientes-airfryer',
        title: "Nuggets Caseros Crujientes (en Airfryer, sin líos)",
        quote: "Los nuggets caseros siempre ganan, y sin freír, mejor aún.",
        description: "Estos nuggets caseros hechos en la freidora de aire son una bomba de sabor y textura, crujientes por fuera y jugosos por dentro, pero sin el empacho del aceite frito. Perfectos para grandes y pequeños, fáciles de hacer y con ingredientes que tienes en casa. Un clásico que no puede faltar en tu repertorio de recetas caseras saludables y rápidas. ¡Además, sin líos y sin ensuciar más de lo necesario!",
        image: "https://natirecetascaseras.wordpress.com/wp-content/uploads/2025/07/f09f8d97-nuggets-caseros-crujientes-en-airfryer-sin-lios-1.jpg",
        image2: "https://natirecetascaseras.wordpress.com/wp-content/uploads/2025/07/f09f8d97-nuggets-caseros-crujientes-en-airfryer-sin-lios.jpg",
        tags: ["Pollo", "Freidora de Aire", "Fácil"],
        ingredients: [
            "500 g de pechuga de pollo picada o triturada (puedes usar pollo ya picado)",
            "1 huevo",
            "3 cdas de pan rallado (y un extra para rebozar)",
            "2 cdas de queso parmesano rallado (opcional)",
            "1 diente de ajo picado",
            "Sal y pimienta al gusto",
            "1 cdita de pimentón dulce o picante, según prefieras",
            "1 cdita de mostaza (opcional)",
            "Aceite de oliva en spray o pincel para dar un toque ligero"
        ],
        steps: [
            "En un bol mezcla el pollo picado con el huevo, pan rallado, queso parmesano, ajo, sal, pimienta, pimentón y mostaza hasta formar una masa homogénea.",
            "Forma nuggets con las manos, tamaño bocado, y pásalos por pan rallado para rebozar.",
            "Rocía ligeramente con aceite de oliva en spray o pincela con un poco de aceite cada nugget para ayudar al dorado.",
            "Coloca los nuggets en la airfryer en una sola capa, sin amontonar.",
            "Cocina a 200°C durante 10-12 minutos, dándoles la vuelta a mitad de tiempo para que queden dorados y crujientes por todos lados.",
            "Sirve calientes, con salsa de tomate casera, mayonesa o tu salsa favorita."
        ],
        natiTip: "Si quieres que queden aún más crujientes, añade una cucharada extra de pan rallado a la mezcla o una pizca de levadura química.",
        prepTime: "25 min",
        difficulty: "Fácil",
        servings: "2-3 personas",
        href: "/recipes/nuggets-caseros-crujientes-airfryer",
        dataAiHint: "chicken nuggets airfryer",
        publishedAt: "2025-07-13"
    },
    {
        id: 'queso-provolone-airfryer',
        title: "Queso Provolone con Tomatitos (en Airfryer, sin complicaciones)",
        quote: "Si el queso se derrite, las penas también.",
        description: "Este provolone en airfryer es el típico antojito de terraza que se hace en 10 minutos sin encender el horno, con ese queso fundido, burbujeante y doradito por arriba, acompañado de tomatitos cherry que revientan de jugosos. Ideal para untar con pan crujiente mientras compartes un vermú o un vino fresco en verano, sin llenar la cocina de calor. Y sí, el truquito para que no se pegue y puedas sacarlo enterito te lo dejo abajo.",
        image: "https://natirecetascaseras.wordpress.com/wp-content/uploads/2025/07/f09fa780-queso-provolone-con-tomatitos-en-airfryer-sin-complicaciones-1.jpg",
        image2: "https://natirecetascaseras.wordpress.com/wp-content/uploads/2025/07/f09fa780-queso-provolone-con-tomatitos-en-airfryer-sin-complicaciones.jpg",
        tags: ["Aperitivos", "Freidora de Aire", "Fácil", "Queso"],
        ingredients: [
            "1 rodaja de queso provolone (aprox. 150-200 g)",
            "6-8 tomatitos cherry",
            "½ cdita de orégano o tomillo",
            "Pimienta negra al gusto",
            "Un chorrito de aceite de oliva",
            "Pan para acompañar"
        ],
        steps: [
            "Coloca el provolone en un pequeño recipiente apto para airfryer (de cerámica o silicona, o papel de horno en la base).",
            "Parte los tomatitos por la mitad y colócalos alrededor del queso.",
            "Espolvorea orégano o tomillo, pimienta negra y un chorrito de aceite por encima.",
            "Cocina en la airfryer a 180°C durante 8-10 minutos hasta que el queso esté fundido y con burbujas doradas.",
            "Sirve inmediatamente con pan crujiente."
        ],
        natiTip: "Pon un disco de papel de horno en la base del recipiente para evitar que el provolone se pegue y puedas servirlo entero con facilidad.",
        prepTime: "12 min",
        difficulty: "Fácil",
        servings: "2 personas",
        href: "/recipes/queso-provolone-airfryer",
        dataAiHint: "provolone airfryer",
        publishedAt: "2025-07-18"
    },
    {
        id: 'chips-calabacin-airfryer',
        title: "Chips de Calabacín Crujientes (en Airfryer, sin aceite y sin líos)",
        quote: "Cuando el calabacín se pone crujiente, el snack se convierte en fiesta.",
        description: "Estos chips de calabacín en airfryer son el snack ideal para cuando te apetece algo crujiente, salado y que no te pese después. Quedan finos, dorados y crujientes por fuera, suaves por dentro, con un toque de sal y especias que los hace irresistibles. Perfectos para acompañar salsas caseras o para picar entre horas, sin necesidad de encender el horno ni freír en aceite.",
        image: "https://natirecetascaseras.wordpress.com/wp-content/uploads/2025/07/f09fa592-chips-de-calabacin-crujientes-en-airfryer-sin-aceite-y-sin-lios-1.jpg",
        image2: "https://natirecetascaseras.wordpress.com/wp-content/uploads/2025/07/f09fa592-chips-de-calabacin-crujientes-en-airfryer-sin-aceite-y-sin-lios.jpg",
        tags: ["Aperitivos", "Freidora de Aire", "Vegano", "Fácil"],
        ingredients: [
            "1 calabacín grande",
            "1 cda de aceite de oliva",
            "Sal al gusto",
            "Pimienta negra o pimentón al gusto",
            "1 cda de pan rallado o parmesano rallado (opcional, para extra crujiente)"
        ],
        steps: [
            "Lava y corta el calabacín en rodajas finas (ideal con mandolina o cuchillo afilado).",
            "Seca las rodajas con papel de cocina para eliminar humedad.",
            "Coloca en un bol, añade el aceite de oliva, sal y especias.",
            "Si quieres extra crujiente, añade pan rallado o parmesano y mezcla bien.",
            "Coloca las rodajas en la airfryer a 180°C durante 10-12 minutos, en una sola capa, removiendo o moviendo ligeramente a mitad de cocción.",
            "Retira cuando estén doradas y crujientes (vigila los últimos minutos para que no se quemen)."
        ],
        natiTip: "Si te sobra calabacín cortado, congélalo en bolsas planas para futuras tandas de chips o para saltear en cenas rápidas.",
        prepTime: "15 min",
        difficulty: "Fácil",
        servings: "2 personas",
        href: "/recipes/chips-calabacin-airfryer",
        dataAiHint: "zucchini chips airfryer",
        publishedAt: "2025-07-15"
    },
    {
        id: 'pollo-limon-airfryer',
        title: "Pollo al Limón Express (en Airfryer, jugoso y con chispa)",
        quote: "El limón le quita las penas al pollo.",
        description: "Este pollo al limón en airfryer es rápido, jugoso y con ese toque fresco y chispeante que se agradece en verano. Listo en 20 minutos, sin ensuciar la cocina y sin complicarte con marinados largos. La piel queda doradita, el interior jugoso y con un sabor cítrico que combina con ensaladas, arroz blanco o unas papas de las de siempre. Ideal para cuando no quieres renunciar a un plato sabroso y casero sin morir de calor en la cocina.",
        image: "https://natirecetascaseras.wordpress.com/wp-content/uploads/2025/07/pollo-al-limon-express-en-airfryer-jugoso-y-con-chispa-1.jpg",
        image2: "https://natirecetascaseras.wordpress.com/wp-content/uploads/2025/07/pollo-al-limon-express-en-airfryer-jugoso-y-con-chispa.jpg",
        tags: ["Pollo", "Freidora de Aire", "Comidas", "Cenas", "Fácil"],
        ingredients: [
            "2 muslos de pollo o contramuslos con piel",
            "1 limón",
            "1 cda de aceite de oliva",
            "1 diente de ajo picado",
            "Sal y pimienta al gusto",
            "Romero o tomillo (opcional)"
        ],
        steps: [
            "Salpimenta los muslos de pollo y colócalos en un bol.",
            "Añade el ajo picado, la ralladura de medio limón y un chorrito del zumo, el aceite y, si usas, el romero o tomillo.",
            "Mezcla bien para que se impregne por todos lados (si tienes 15 min, deja reposar, pero si no, directo).",
            "Coloca en la airfryer a 180°C durante 18-20 minutos, dándoles la vuelta a mitad de cocción.",
            "Al sacar, añade el resto del zumo de limón por encima y sirve caliente."
        ],
        natiTip: "Si quieres la piel más crujiente, sube los últimos 2 minutos a 200°C y vigila para que se dore sin quemarse.",
        prepTime: "20 min",
        difficulty: "Fácil",
        servings: "2 personas",
        href: "/recipes/pollo-limon-airfryer",
        dataAiHint: "lemon chicken airfryer",
        publishedAt: "2025-07-14"
    },
    {
        id: 'tarta-queso-dulce-leche-freidora-aire',
        title: "Tarta de Queso con Dulce de Leche en Freidora de Aire",
        quote: "¿Tarta de queso en freidora de aire? ¡Y con dulce de leche, nada menos!",
        description: "Esta maravilla cremosa es la prueba de que los postres caseros también pueden ser rápidos, potentes y sin encender el horno. Una base suave, un relleno que se deshace en la boca y ese toque goloso de dulce de leche que lo cambia todo. Ideal para esos días en los que necesitas un postre urgente, pero no quieres renunciar al sabor de verdad.",
        image: "https://natirecetascaseras.wordpress.com/wp-content/uploads/2024/09/tarta-de-queso.jpg",
        image2: "https://natirecetascaseras.wordpress.com/wp-content/uploads/2024/09/dsc05769.jpg",
        tags: ["Postres", "Freidora de Aire", "Tartas", "Fácil"],
        ingredients: [
            "300 g de queso crema",
            "2 huevos (talla L)",
            "70 g de azúcar",
            "10 g de maicena",
            "100 g de dulce de leche",
            "75 g de margarina",
            "30 galletas de chocolate (tipo María o digestive de choco)"
        ],
        steps: [
            "Tritura las galletas y mézclalas con la margarina derretida para crear la base.",
            "En un bol, bate el queso crema, los huevos, el azúcar y la maicena hasta obtener una mezcla homogénea.",
            "Incorpora el dulce de leche y mezcla suavemente.",
            "Vierte la mezcla sobre la base de galleta en un molde apto para freidora de aire.",
            "Cocina en la freidora de aire a 160°C en modo “bake” durante 25 minutos."
        ],
        prepTime: "35 min",
        difficulty: "Fácil",
        servings: "1 tarta pequeña",
        href: "/recipes/tarta-queso-dulce-leche-freidora-aire",
        dataAiHint: "air fryer cheesecake",
        publishedAt: "2024-09-06",
        videoUrl: "https://youtu.be/0TrespbExPA"
    },
    {
        id: 'galletas-avena-chocolate-freidora-aire',
        title: "Galletas de Avena y Chocolate en Freidora de Aire",
        description: "Estas irresistibles galletas de avena y chocolate son la elección perfecta para quienes buscan una opción saludable y exquisita. Se cocinan en un instante en la freidora de aire. ¡Ideales para un desayuno, merienda o postre!",
        image: "https://natirecetascaseras.wordpress.com/wp-content/uploads/2025/04/gemini_generated_image_yicmu7yicmu7yicm.jpeg",
        image2: "https://natirecetascaseras.wordpress.com/wp-content/uploads/2025/04/gemini_generated_image_fz7k1sfz7k1sfz7k-1.jpeg",
        tags: ["Postres", "Freidora de Aire", "Galletas", "Saludable"],
        ingredients: [
            "200 g de copos de avena",
            "75 g de azúcar moreno",
            "60 ml de leche de almendra",
            "50 ml de aceite vegetal suave",
            "1 huevo mediano",
            "1/2 cucharadita de bicarbonato de sodio",
            "1/4 cucharadita de sal",
            "1/2 cucharadita de canela molida (opcional)",
            "75 g de chips de chocolate"
        ],
        steps: [
            "Precalienta la freidora de aire a 160°C.",
            "Mezcla los ingredientes secos (avena, azúcar, bicarbonato, sal, canela) en un bol.",
            "En otro bol, bate el huevo con el aceite y la leche de almendra.",
            "Combina ambas mezclas y deja reposar 5-10 minutos para que la avena se hidrate.",
            "Incorpora los chips de chocolate.",
            "Forma pequeñas bolas de masa y colócalas en la cesta de la freidora, dejando espacio entre ellas.",
            "Cocina a 160°C durante 8-12 minutos, hasta que estén doradas.",
            "Deja enfriar en una rejilla antes de devorarlas."
        ],
        prepTime: "25 min",
        difficulty: "Fácil",
        servings: "12-15 galletas",
        href: "/recipes/galletas-avena-chocolate-freidora-aire",
        dataAiHint: "air fryer oatmeal cookies",
        publishedAt: "2025-04-16"
    },
    {
        id: 'banquete-dr-frankenstein',
        title: "El Banquete del Dr. Frankenstein",
        quote: "La ciencia solo se detiene ante la falta de imaginación. O ante el terror más puro.",
        description: "Una receta terroríficamente deliciosa para crear los ojos de las creaciones fallidas del Dr. Frankenstein. ¡Perfecta para una noche de Halloween inolvidable y para sorprender a 6 almas valientes!",
        image: "https://natirecetascaseras.wordpress.com/wp-content/uploads/2025/08/el-banquete-del-dr.-frankenstein-receta-para-6-almas-valientes-1.jpg",
        image2: "https://natirecetascaseras.wordpress.com/wp-content/uploads/2025/08/el-banquete-del-dr.-frankenstein-receta-para-6-almas-valientes.jpg",
        tags: ["Aperitivos", "Halloween", "Fácil"],
        ingredients: [
            "6 huevos duros",
            "1 aguacate maduro",
            "2 cucharadas de mayonesa",
            "Sal y pimienta al gusto",
            "6 aceitunas negras sin hueso (12 mitades)",
            "Salsa de tomate o ketchup",
            "Pimentón dulce"
        ],
        steps: [
            "Pela los huevos duros, córtalos por la mitad y extrae las yemas con cuidado de no romper las claras.",
            "En un cuenco, machaca las yemas con el aguacate y la mayonesa hasta crear una pasta verdosa. Salpimienta al gusto.",
            "Con una manga pastelera (o una bolsa), rellena cada mitad de clara con la mezcla. ¡Ahora parecen ojos de zombie!",
            "Coloca media aceituna negra en el centro de cada ojo para simular la pupila.",
            "Con un palillo bañado en salsa de tomate, dibuja venas rojas saliendo de la pupila para un efecto terrorífico.",
            "Dispón los ojos en una bandeja oscura. Espolvorea un poco de pimentón dulce alrededor para que la sangre parezca más intensa."
        ],
        natiTip: "Para una presentación aún más tétrica, sirve los ojos sobre una cama de rúcula oscura o lombarda, como si emergieran de un nido de monstruo. Unas velas parpadeantes en la mesa harán el resto.",
        servings: "6 personas",
        difficulty: "Fácil",
        prepTime: "25 min",
        href: "/recipes/banquete-dr-frankenstein",
        dataAiHint: "halloween monster eyes",
        publishedAt: "2025-08-26"
    },
    {
        id: 'magdalenas-leche-condensada-chocolate-blanco',
        title: "Magdalenas de Leche Condensada con Chips de Chocolate Blanco",
        quote: "Pequeñas bombas de dulzura que esconden un secreto irresistible en cada mordisco. 🧁💥",
        description: "Magdalenas esponjosas y dulces con leche condensada, perfectas para desayunos, meriendas o para cualquier momento dulce. Los chips de chocolate blanco aportan un contraste cremoso en cada bocado.",
        image: "https://natirecetascaseras.wordpress.com/wp-content/uploads/2025/08/magdalenas-de-leche-condensada-con-chips-de-chocolate-blanco.jpg",
        image2: "https://natirecetascaseras.wordpress.com/wp-content/uploads/2025/08/gemini_generated_image_q8538sq8538sq853.png",
        tags: ["Postres", "Desayunos", "Fácil"],
        ingredients: [
            "125 g de mantequilla a temperatura ambiente",
            "100 g de azúcar",
            "2 huevos",
            "200 g de harina",
            "1 cdta de levadura química",
            "1 pizca de sal",
            "100 g de leche condensada",
            "50 g de chips de chocolate blanco",
            "1 cdta de esencia de vainilla",
            "Moldes para magdalenas"
        ],
        steps: [
            "Bate la mantequilla con el azúcar hasta obtener una mezcla cremosa.",
            "Añade los huevos uno a uno, batiendo bien entre cada adición.",
            "Tamiza la harina con la levadura y la sal e incorpórala suavemente a la mezcla.",
            "Añade la leche condensada y la esencia de vainilla, mezclando hasta integrar.",
            "Incorpora los chips de chocolate blanco de forma homogénea.",
            "Llena los moldes hasta ¾ de su capacidad y hornea a 180 °C durante 18–20 min.",
            "Deja enfriar 5 min en los moldes y luego sobre rejilla antes de servir."
        ],
        natiTip: "Para magdalenas más esponjosas, separa las claras y bátelas a punto de nieve antes de incorporarlas a la mezcla.",
        variations: [
            "Sustituye los chips de chocolate blanco por chocolate negro, frutos secos o caramelo.",
            "Añade ralladura de limón o naranja para un sabor más fresco.",
            "Haz versiones mini o grandes según la ocasión."
        ],
        accompanimentSuggestions: [
            { text: "Café, chocolate caliente o leche fría.", href: "#" },
            { text: "Perfectas para desayunos, meriendas o picnic.", href: "#" },
            { text: "Presentación en bandeja con cápsulas coloridas.", href: "#" }
        ],
        servings: "12 magdalenas",
        difficulty: "Fácil",
        prepTime: "30 min",
        href: "/recipes/magdalenas-leche-condensada-chocolate-blanco",
        dataAiHint: "condensed milk muffins",
        publishedAt: "2025-08-26"
    },
    {
        id: 'canape-el-manchego-se-sale',
        title: "Canapé 'El Manchego se Sale'",
        quote: "Porque el queso manchego no está para ser discreto.",
        description: "Un bocado con sabor a aperitivo de pueblo, vermú de domingo y Navidad de verdad, con el punto canalla que convierte lo tradicional en irresistible.",
        image: "https://natirecetascaseras.wordpress.com/wp-content/uploads/2025/07/canape-el-manchego-se-sale.jpg",
        image2: "https://natirecetascaseras.wordpress.com/wp-content/uploads/2025/07/canape-el-manchego-se-sale-1.jpg",
        tags: ["Aperitivos", "Navidad", "Queso", "Canapés Salados"],
        ingredients: [
            "12 rebanadas finas de pan rústico",
            "150 g de queso manchego curado, cortado en dados pequeños",
            "½ bote de pimientos del piquillo asados (o pimientos rojos asados)",
            "6-8 aceitunas negras (sin hueso), picadas finamente",
            "Hojas de tomillo fresco",
            "Aceite de oliva virgen extra",
            "Sal y pimienta negra al gusto",
            "½ diente de ajo (opcional)"
        ],
        steps: [
            "Tritura los pimientos asados con un chorrito de aceite de oliva, sal, pimienta y, si quieres, medio diente de ajo para más sabor, hasta obtener una crema espesa.",
            "Tosta las rebanadas de pan en horno a 180°C durante 5-7 minutos con un chorrito de aceite para que queden crujientes.",
            "Unta cada rebanada con una capa generosa de crema de pimientos asados.",
            "Coloca encima algunos dados de queso manchego curado.",
            "Añade aceituna negra picada por encima.",
            "Termina con unas hojitas de tomillo fresco y un chorrito de aceite de oliva virgen extra antes de servir."
        ],
        natiTip: "Si quieres un toque especial, añade unas gotitas de miel sobre el manchego justo antes de servir: el contraste dulce-salado con el pimiento es un espectáculo.",
        servings: "12 unidades",
        href: "/recipes/canape-el-manchego-se-sale",
        dataAiHint: "manchego cheese canape",
        publishedAt: "2025-08-24"
    },
    {
        id: 'canape-el-brie-se-suelta-la-melena',
        title: "Canapé 'El Brie se Suelta la Melena'",
        quote: "Porque hasta el queso brie merece su momento de fiesta.",
        description: "Un canapé crujiente con queso brie cremoso, un toque de mermelada de higos, nueces tostadas y romero, creando un contraste dulce-salado que convierte cada bocado en un abrazo de Navidad.",
        image: "https://natirecetascaseras.wordpress.com/wp-content/uploads/2025/07/canape-el-brie-se-suelta-la-melena.jpg",
        image2: "https://natirecetascaseras.wordpress.com/wp-content/uploads/2025/07/canape-el-brie-se-suelta-la-melena-1.jpg",
        tags: ["Aperitivos", "Navidad", "Queso", "Canapés Salados"],
        ingredients: [
            "12 rebanadas de pan rústico o baguette",
            "150 g de queso brie (o camembert), cortado en láminas",
            "3-4 cucharadas de mermelada de higos o frutos rojos",
            "8-10 nueces tostadas, picadas groseramente",
            "Hojas de romero fresco (o tomillo)",
            "Aceite de oliva virgen extra",
            "Pimienta negra recién molida"
        ],
        steps: [
            "Tostar las rebanadas de pan en el horno a 180°C durante 5-7 minutos con un chorrito de aceite de oliva para que queden crujientes.",
            "Colocar una lámina de queso brie sobre cada tostada (si te gusta fundido, calienta 2-3 minutos antes de continuar).",
            "Añadir una cucharadita de mermelada de higos o frutos rojos encima del brie.",
            "Esparcir las nueces tostadas picadas.",
            "Añadir hojas de romero fresco y un toque de pimienta negra.",
            "Terminar con un chorrito de aceite de oliva virgen extra antes de servir."
        ],
        natiTip: "Si quieres que queden más golosos, calienta un poquito la mermelada antes de ponerla y añade una pizca de ralladura de naranja para un aroma navideño brutal.",
        accompanimentSuggestions: [
            { text: "Copa de cava brut nature", href: "#" },
            { text: "Vino espumoso rosado frío", href: "#" }
        ],
        servings: "12 unidades",
        href: "/recipes/canape-el-brie-se-suelta-la-melena",
        dataAiHint: "brie fig canape",
        publishedAt: "2025-08-24"
    },
    {
        id: 'canape-vegano-rollitos-verde-rebelde',
        title: "Canapé Vegano: 'Rollitos Verde Rebelde'",
        quote: "Porque los veganos también merecen un canapé que haga girar cabezas.",
        description: "Mini rollitos de calabacín con pesto vegano y tiras de tomate seco, adornados con piñones tostados. Un bocado fresco, ligero y sorprendente.",
        image: "https://natirecetascaseras.wordpress.com/wp-content/uploads/2025/08/canape-vegano-rollitos-verde-rebelde-1.jpg",
        image2: "https://natirecetascaseras.wordpress.com/wp-content/uploads/2025/08/canape-vegano-rollitos-verde-rebelde.jpg",
        tags: ["Aperitivos", "Vegano", "Fácil", "Canapés Veganos"],
        ingredients: [
            "1 calabacín grande cortado en láminas finas",
            "2 cucharadas de pesto vegano",
            "6 tomates secos en aceite, cortados en tiras",
            "Piñones tostados para decorar"
        ],
        steps: [
            "Asa ligeramente las láminas de calabacín a la plancha para que sean flexibles.",
            "Unta cada lámina con una fina capa de pesto vegano.",
            "Coloca una tira de tomate seco y enrolla formando mini rollitos.",
            "Asegura con un palillo y decora con piñones tostados."
        ],
        natiTip: "Añade unas hojas de albahaca dentro del rollito para un aroma fresco extra.",
        variations: [
            "Sustituye los piñones por almendras laminadas para un toque crujiente diferente.",
            "Cambia el pesto vegano por hummus de albahaca para un sabor más suave.",
            "Añade tiras finas de pimiento rojo asado dentro del rollito para más color."
        ],
        servings: "12 unidades",
        href: "/recipes/canape-vegano-rollitos-verde-rebelde",
        dataAiHint: "zucchini rolls canape",
        publishedAt: "2025-08-24"
    },
    {
        id: 'canape-dulce-bocados-frutos-bosque',
        title: "Canapé Dulce: “Bocados de Frutos del Bosque”",
        quote: "Este canapé combina mini tartaletas crujientes con crema de mascarpone infusionada con miel y una corona de frutos rojos frescos.",
        description: "Un bocado que sabe a picnic en el jardín, tardes de verano y risas compartidas, con el toque dulce que convierte lo clásico en irresistible.",
        image: "https://natirecetascaseras.wordpress.com/wp-content/uploads/2025/08/canape-dulce-bocados-de-frutos-del-bosque-1.jpg",
        image2: "https://natirecetascaseras.wordpress.com/wp-content/uploads/2025/08/canape-dulce-bocados-de-frutos-del-bosque.jpg",
        tags: ["Aperitivos", "Postres", "Fruta", "Fácil", "Canapés Dulces"],
        ingredients: [
            "12 bases de mini tartaletas (masa quebrada o galleta dulce)",
            "100 g de mascarpone",
            "50 g de nata para montar",
            "2 cucharaditas de miel infusionada con vainilla",
            "50 g de frutos rojos (fresas, frambuesas, arándanos)",
            "Hojas de menta para decorar"
        ],
        steps: [
            "Monta la nata y mezcla suavemente con el mascarpone y la miel hasta obtener una crema ligera.",
            "Rellena cada tartaleta con la crema de mascarpone.",
            "Coloca 2-3 frutos rojos sobre cada tartaleta.",
            "Decora con una hojita de menta."
        ],
        natiTip: "Si quieres un efecto sorpresa, añade unas escamas de chocolate blanco sobre los frutos justo antes de servir: contraste crujiente y dulce asegurado.",
        variations: [
            "Sustituye los frutos rojos por mango o kiwi para un toque tropical.",
            "Cambia la miel por sirope de arce para una versión más ligera.",
            "Añade ralladura de limón o naranja para un aroma cítrico extra."
        ],
        servings: "12 unidades",
        href: "/recipes/canape-dulce-bocados-frutos-bosque",
        dataAiHint: "fruit tartlets mascarpone",
        publishedAt: "2025-08-25"
    },
    {
        id: 'burrito-de-pescado-enchilado',
        title: "Burrito de Pescado Enchilado: Explosión de Sabor",
        description: "Descubre una explosión de sabor con este original burrito de pescado enchilado. La combinación exótica de mango dulce, el toque crujiente del repollo morado y el pescado sazonado en salsa enchilada te sorprenderá. ¡Una receta fresca y deliciosa para salir de lo común!",
        image: "https://natirecetascaseras.wordpress.com/wp-content/uploads/2025/04/gemini_generated_image_w666k1w666k1w666.jpeg",
        image2: "https://natirecetascaseras.wordpress.com/wp-content/uploads/2025/04/gemini_generated_image_pl839wpl839wpl83.jpeg",
        tags: ["Pescados", "Comidas", "Cenas", "Fácil"],
        ingredients: [
            "Para el Pescado Enchilado:",
            "600 g de filetes de pescado blanco firme (bacalao, tilapia, merluza), cortados en tiras de 2-3 cm de ancho",
            "2 cucharadas de aceite de oliva",
            "2 cucharadas de pasta de chile ancho o salsa enchilada comercial",
            "1 cucharadita de comino molido",
            "1/2 cucharadita de orégano seco",
            "Sal y pimienta negra al gusto",
            "Para el Arroz de Cilantro y Lima:",
            "2 tazas de arroz blanco cocido",
            "El jugo de 1 lima grande",
            "1/4 taza de cilantro fresco picado",
            "Una pizca de sal",
            "Para el Repollo Morado con Vinagreta Cítrica:",
            "2 tazas de repollo morado rallado finamente",
            "El jugo de 1/2 naranja",
            "1 cucharada de vinagre de manzana",
            "1 cucharadita de miel o sirope de agave (opcional)",
            "Una pizca de sal",
            "Para el Pico de Gallo de Mango:",
            "1 mango grande maduro, pelado y cortado en cubitos pequeños",
            "1/2 cebolla roja pequeña, finamente picada",
            "1 jalapeño pequeño (sin semillas y picado finamente, opcional)",
            "El jugo de 1/2 lima",
            "1/4 taza de cilantro fresco picado",
            "Una pizca de sal",
            "Otros Ingredientes:",
            "4 tortillas de harina grandes",
            "1 aguacate maduro, en láminas o hecho guacamole",
            "Salsa cremosa de chipotle o sriracha mayo (opcional, al gusto)"
        ],
        steps: [
            "Prepara el pescado enchilado: En un bol, mezcla el aceite de oliva, la pasta de chile ancho o salsa enchilada, el comino, el orégano, la sal y la pimienta. Agrega las tiras de pescado y asegúrate de que estén bien cubiertas. Deja marinar durante al menos 15 minutos.",
            "Cocina el pescado: Calienta una sartén grande a fuego medio-alto. Cocina el pescado marinado durante 3-5 minutos por cada lado, o hasta que esté opaco y cocido por completo. Retira del fuego y reserva.",
            "Prepara el arroz de cilantro y lima: En un bol, mezcla el arroz blanco cocido con el jugo de lima, el cilantro picado y la sal. Reserva.",
            "Prepara el repollo morado: En otro bol, mezcla el repollo morado rallado con el jugo de naranja, el vinagre de manzana, la miel (si la usas) y la sal. Masajea ligeramente con las manos para que el repollo se ablande un poco. Reserva.",
            "Prepara el pico de gallo de mango: En un bol aparte, combina los cubitos de mango, la cebolla roja picada, el jalapeño (si lo usas), el jugo de lima, el cilantro picado y la sal. Mezcla suavemente y reserva.",
            "Calienta las tortillas: Calienta las tortillas de harina en una sartén seca o en el microondas hasta que estén suaves y flexibles.",
            "Monta los burritos: Coloca una tortilla caliente sobre una superficie plana. Distribuye una porción de arroz de cilantro y lima en el centro. Luego, añade unas tiras de pescado enchilado, repollo morado, pico de gallo de mango y aguacate (en láminas o guacamole). Si lo deseas, añade un poco de salsa cremosa de chipotle o sriracha mayo.",
            "Enrolla los burritos: Dobla los lados de la tortilla hacia el centro y luego enrolla desde la parte inferior hacia arriba, asegurándote de que el relleno quede bien contenido.",
            "Sirve: Sirve los burritos inmediatamente."
        ],
        variations: [
            "Puedes usar otros pescados blancos firmes como el mahi-mahi o incluso camarones. Ajusta el tiempo de cocción según el tipo de marisco.",
            "Ajusta la cantidad de pasta de chile o salsa enchilada y la adición de jalapeño según tu preferencia de picante.",
            "Si deseas un burrito más contundente, puedes añadir frijoles negros cocidos o refritos.",
            "Un poco de queso Monterey Jack rallado puede añadir un toque cremoso."
        ],
        accompanimentSuggestions: [
            { text: "Ensalada Fresca", href: "#" },
            { text: "Chips de Tortilla", href: "#" },
            { text: "Elote (Maíz Callejero)", href: "#" }
        ],
        servings: "4 burritos",
        href: "/recipes/burrito-de-pescado-enchilado",
        dataAiHint: "fish burrito mango",
        publishedAt: "2025-04-29"
    },
    {
        id: 'boquerones-en-escabeche',
        title: "Boquerones en Escabeche: La Rebelión del Pescado Pequeño",
        quote: "¿Cansado de los mismos boquerones en escabeche de siempre, sosos y predecibles? ¡Pues se acabó la dictadura del aburrimiento!",
        description: "Esto no es solo escabeche; es una explosión de sabor con toques cítricos, aromáticos y un puntito picante que te recordará quién manda. ¡Prepárate para la locura, porque estos boquerones tienen más actitud que un punk en concierto!",
        image: "https://natirecetascaseras.wordpress.com/wp-content/uploads/2025/05/gemini_generated_image_x9zsc1x9zsc1x9zs.jpeg",
        image2: "https://natirecetascaseras.wordpress.com/wp-content/uploads/2025/05/gemini_generated_image_mta90omta90omta9.jpeg",
        tags: ["Pescados", "Aperitivos", "Fácil"],
        ingredients: [
            "500 g de boquerones frescos (limpios, sin cabeza ni espina central)",
            "150 ml de aceite de oliva virgen extra",
            "75 ml de vinagre de Jerez",
            "50 ml de vino blanco seco",
            "4 dientes de ajo laminados",
            "2 hojas de laurel",
            "1 cucharadita de pimienta negra en grano",
            "1 cucharadita de pimentón de la Vera dulce",
            "1 guindilla fresca (o media)",
            "½ cucharadita de ralladura de naranja",
            "Sal gorda al gusto"
        ],
        steps: [
            "Coloca los boquerones limpios en un recipiente, espolvorea con sal gorda y deja reposar en la nevera 30-60 minutos. Luego, enjuágalos bien y sécalos con papel de cocina.",
            "En un cazo, calienta el aceite y sofríe los ajos, el laurel y la pimienta en grano hasta que los ajos empiecen a dorarse.",
            "Retira el cazo del fuego, añade el pimentón y la guindilla, y remueve rápido. Vuelve al fuego bajo, vierte el vinagre y el vino, y deja hervir suavemente 3-5 minutos.",
            "Retira del fuego, añade la ralladura de naranja y sumerge los boquerones en el escabeche caliente, asegurándote de que queden bien cubiertos.",
            "Deja enfriar a temperatura ambiente, tapa y guarda en la nevera. Idealmente, deja reposar al menos 24 horas para que cojan todo el sabor."
        ],
        natiTip: "Si bien esta receta es rebelde y sin verduras, si echas de menos el toque clásico, puedes añadir unas rodajas finas de zanahoria y cebolla al sofrito de ajos. Pero prueba primero esta versión, ¡te sorprenderá!",
        servings: "4 personas",
        prepTime: "20 min + reposo",
        difficulty: "Fácil",
        href: "/recipes/boquerones-en-escabeche",
        dataAiHint: "pickled anchovies",
        publishedAt: "2025-05-24"
    },
    {
        id: 'mero-al-horno-salsa-citrico-mediterranea',
        title: "Mero al Horno con Salsa Cítrico-Mediterránea y Patatas al Tomillo",
        quote: "El secreto no está en el pescado, sino en la salsa que lo mima hasta volverlo mantequilla en la boca 🍋✨",
        description: "Un mero tierno, jugoso, con una salsa de limón, miel y mostaza que rompe esquemas. Nada de lo típico que ves en redes: aquí el limón no está solo, viene acompañado de hierbas, vino blanco y un puntito dulce que equilibra. Y de guarnición, patatas finas al tomillo que absorben todo el sabor del asado. Tradición y canalleo en la misma bandeja.",
        image: "https://natirecetascaseras.wordpress.com/wp-content/uploads/2025/08/mero-al-horno-con-salsa-citrico-mediterranea-y-patatas-al-tomillo.jpg",
        image2: "https://natirecetascaseras.wordpress.com/wp-content/uploads/2025/08/mero-al-horno-con-salsa-citrico-mediterranea-y-patatas-al-tomillo-1.jpg",
        tags: ["Pescados", "Comidas", "Cenas", "Fácil"],
        ingredients: [
            "4 lomos de mero fresco (200 g aprox. cada uno, sin piel ni espinas)",
            "2 limones (uno en rodajas, uno para zumo y ralladura)",
            "1 cucharada de miel suave (de azahar o romero)",
            "1 cucharadita de mostaza antigua",
            "4 cucharadas de aceite de oliva virgen extra",
            "1 diente de ajo majado",
            "1 ramita de romero fresco",
            "2 ramitas de tomillo fresco",
            "1/2 vaso de vino blanco seco",
            "Sal marina y pimienta negra molida",
            "4 patatas medianas",
            "Aceite de oliva virgen extra",
            "Tomillo fresco o seco",
            "Sal"
        ],
        steps: [
            "Precalienta el horno a 190 °C.",
            "Lamina las patatas (tipo panadera), colócalas en una bandeja de horno, salpimenta, añade aceite de oliva y tomillo. Hornea 20 minutos hasta que se doren un poco.",
            "Prepara la salsa: mezcla el zumo y la ralladura de un limón, la miel, la mostaza, el vino blanco, 2 cucharadas de aceite, el ajo y unas hojas de romero picado.",
            "Pasados los 20 min, coloca los lomos de mero sobre las patatas, añade rodajas finas de limón por encima y riega con la salsa.",
            "Hornea 12-15 minutos (depende del grosor). El mero debe quedar blanco nacarado y jugoso.",
            "Reposa 2 minutos fuera del horno y sirve con hierbas frescas."
        ],
        natiTip: "Si quieres subir el nivel, añade alcaparras o aceitunas negras picadas a la salsa. El contraste con la miel y el limón es un viaje directo al Mediterráneo más canalla.",
        variations: [
            "Con verduras asadas (calabacín, pimientos, cebolla roja) en lugar de patatas, queda más ligero.",
            "Sustituye el vino blanco por un chorro de vermut blanco: da un perfume brutal.",
            "Si vas con prisa, cocina las patatas 5 minutos en el microondas antes de meterlas al horno."
        ],
        accompanimentSuggestions: [
            { text: "Un Verdejo o Godello fresquito", href: "#" },
            { text: "Ensalada de rúcula o escarola", href: "#" }
        ],
        servings: "4 personas",
        href: "/recipes/mero-al-horno-salsa-citrico-mediterranea",
        dataAiHint: "grouper baked potatoes",
        publishedAt: "2025-08-24"
    },
    {
        id: 'dorada-al-horno-verduras-mediterraneas',
        title: "Dorada al Horno con Verduras Mediterráneas",
        description: "Disfruta de la frescura del mar con esta receta de dorada al horno, acompañada de una base de patatas tiernas y una selección de verduras mediterráneas llenas de sabor. Horneado a la perfección, el pescado queda jugoso y las verduras se caramelizan ligeramente, creando una sinfonía de texturas y aromas que te transportarán a la costa. Un plato sencillo pero elegante, ideal para cualquier ocasión.",
        image: "https://natirecetascaseras.wordpress.com/wp-content/uploads/2025/05/gemini_generated_image_dxm47vdxm47vdxm4.jpeg",
        image2: "https://natirecetascaseras.wordpress.com/wp-content/uploads/2025/05/gemini_generated_image_llwkillwkillwkil.jpeg",
        tags: ["Pescados", "Comidas", "Cenas", "Fácil"],
        ingredients: [
            "2 doradas frescas enteras (de unos 300-400 g cada una), limpias y escamadas",
            "3 patatas medianas, peladas y cortadas en rodajas de medio centímetro",
            "1 cebolla grande, cortada en juliana gruesa",
            "1 pimiento rojo, sin semillas y cortado en tiras gruesas",
            "1 pimiento verde, sin semillas y cortado en tiras gruesas",
            "2 tomates maduros, cortados en gajos",
            "4 dientes de ajo, pelados y laminados",
            "100 ml de vino blanco seco",
            "50 ml de aceite de oliva virgen extra",
            "El jugo de 1 limón",
            "1 cucharadita de orégano seco",
            "1/2 cucharadita de tomillo seco",
            "Unas ramitas de perejil fresco picado",
            "Sal marina",
            "Pimienta negra recién molida",
            "Opcional: unas aceitunas negras, unas alcaparras"
        ],
        steps: [
            "Precalienta el horno: Precalienta el horno a 200°C (400°F).",
            "Prepara la base de verduras: En una fuente para horno grande, coloca las rodajas de patata, la cebolla en juliana, las tiras de pimiento rojo y verde, y los gajos de tomate. Añade los ajos laminados.",
            "Aliña las verduras: Riega las verduras con la mitad del aceite de oliva y el vino blanco. Espolvorea con la mitad del orégano, la mitad del tomillo, sal y pimienta al gusto. Mezcla bien para que todas las verduras queden impregnadas.",
            "Hornea las verduras: Introduce la fuente en el horno precalentado y hornea durante unos 20-25 minutos, o hasta que las patatas estén casi tiernas.",
            "Prepara el pescado: Mientras se hornean las verduras, haz unos cortes diagonales en la piel de cada dorada por ambos lados. Salpimienta el interior y el exterior de los pescados. Riega el interior de cada dorada con un poco de jugo de limón.",
            "Coloca el pescado sobre las verduras: Retira la fuente del horno con cuidado y coloca las doradas enteras sobre la cama de patatas y verduras.",
            "Aliña el pescado: Riega las doradas con el resto del aceite de oliva y el jugo de limón. Espolvorea con el resto del orégano y el tomillo. Si deseas, añade unas aceitunas negras y alcaparras alrededor del pescado y las verduras.",
            "Hornea el conjunto: Vuelve a introducir la fuente en el horno y hornea durante otros 15-20 minutos, o hasta que las doradas estén hechas (la carne debe separarse fácilmente de la espina) y las verduras estén tiernas y ligeramente doradas.",
            "Sirve: Retira la fuente del horno y espolvorea el perejil fresco picado por encima. Sirve inmediatamente."
        ],
        accompanimentSuggestions: [
            { text: "Verdejo", href: "#" },
            { text: "Albariño", href: "#" },
            { text: "Sauvignon Blanc", href: "#" }
        ],
        prepTime: "50 min",
        difficulty: "Fácil",
        servings: "2 personas",
        href: "/recipes/dorada-al-horno-verduras-mediterraneas",
        dataAiHint: "baked sea bream vegetables",
        publishedAt: "2025-05-25"
    },
    {
        id: 'vasitos-yogur-melocoton-asado',
        title: "Vasitos de Yogur Griego, Melocotón Asado y Crocante de Avena",
        quote: "¡Un postre fresquito, dulce y con un toque crujiente que te va a dejar flipando!",
        description: "Un postre fresquito, dulce y con un toque crujiente que te va a dejar flipando. Ideal para una merienda especial o un postre ligero.",
        image: "https://natirecetascaseras.wordpress.com/wp-content/uploads/2025/06/portada-de-album-de-musica-electronica-en-negro-verde-neon-estilo-tipografico-web.jpg",
        image2: "https://natirecetascaseras.wordpress.com/wp-content/uploads/2025/06/vasitos-de-yogur-griego-melocoton-asado-y-crocante-de-avena.jpg",
        tags: ["Postres", "Yogur", "Fruta", "Fácil"],
        ingredients: [
            "400 g de yogur griego natural",
            "2 melocotones maduros",
            "2 cucharadas de miel de flores",
            "60 g de copos de avena",
            "30 g de mantequilla",
            "1 cucharada de azúcar moreno",
            "Una pizca de canela en polvo (opcional)",
            "Un puñado de nueces o almendras picadas"
        ],
        steps: [
            "Asar los melocotones: Precalienta el horno a 180°C. Corta los melocotones por la mitad, quita el hueso y colócalos en una bandeja para horno con la piel hacia abajo. Rocíalos con una cucharada de miel y espolvorea un poco de canela si quieres. Hornea durante 20 minutos o hasta que estén tiernos y doraditos.",
            "Preparar el crocante de avena: En una sartén, derrite la mantequilla a fuego medio. Añade los copos de avena, el azúcar moreno y las nueces picadas. Cocina, moviendo constantemente, hasta que la mezcla esté dorada y crujiente. Ojo que no se queme.",
            "Montar los vasitos: En cada vasito o copa, pon una base de yogur griego, luego añade trozos del melocotón asado y termina con una buena capa de crocante de avena. Repite capas si te apetece.",
            "El toque final: Riega con la cucharada de miel que queda y, si quieres, añade una hojita de menta para dar frescura."
        ],
        natiTip: "Si quieres un puntito más goloso y adulto, un chorrito de licor de melocotón o incluso un poco de vermut rojo infusionado va de lujo. Pero ojo, solo para mayores de 18 y con cabeza, que aquí no estamos para desmadrarnos.",
        prepTime: "30 min",
        difficulty: "Fácil",
        servings: "4 vasitos",
        href: "/recipes/vasitos-yogur-melocoton-asado",
        dataAiHint: "yogurt peach cups",
        publishedAt: "2025-06-27",
    },
    {
        id: 'tarta-horchata-fartons',
        title: "Tarta de Horchata y Fartons: La Valenciana Canalla (y con Flow)",
        quote: "“Porque la horchata no solo se bebe, se celebra. Y con fartons crujientes por encima, aún mejor.”",
        description: "Todos hacen la misma: horchata, fartons blanditos y canela arriba. Aquí no. Aquí la horchata se convierte en una crema suave y perfumada, con un toque de licor para sacar la sonrisa, fartons arriba caramelizados con almendras, un toque de sal en escamas, y el crunch final de un soplete. Así es como la horchata se convierte en tarta de verano con flow, crujiente y con carácter.",
        image: "https://natirecetascaseras.wordpress.com/wp-content/uploads/2025/06/f09f8db0-tarta-de-horchata-y-fartons-la-valenciana-canalla-y-con-flow-2.jpg",
        image2: "https://natirecetascaseras.wordpress.com/wp-content/uploads/2025/07/tarta-de-horchata-y-fartons-la-valenciana-canalla-y-con-flow.jpg",
        tags: ["Postres", "Tartas", "Verano"],
        ingredients: [
            "Para la base: 6 fartons, 30g mantequilla derretida, 2 cucharadas azúcar moreno",
            "Para la crema: 500 ml horchata de buena calidad, 80 g azúcar, 35 g maicena, 3 yemas de huevo, 1 rama de canela, Piel de 1 limón",
            "30 ml licor de crema de horchata o Amaretto (opcional)",
            "Para el topping: 3 fartons, 2 cucharadas azúcar moreno, 1 puñado de almendra laminada, Ralladura de limón, Sal en escamas",
            "Canela en polvo (opcional)"
        ],
        steps: [
            "Base: Cubre la base de un molde de 22cm con fartons cortados. Pincela con mantequilla derretida y azúcar moreno. Hornea a 180°C por 10 min.",
            "Crema: Calienta la horchata con canela y piel de limón. Bate yemas con azúcar y maicena. Cuela la horchata y mézclala con las yemas.",
            "Cocina la mezcla a fuego bajo hasta que espese. Retira y añade el licor. Vierte sobre la base.",
            "Topping: Trocea fartons y colócalos sobre la crema. Espolvorea almendras y azúcar moreno. Hornea 10 min a 180°C.",
            "Enfría y refrigera al menos 4 horas.",
            "Final: Antes de servir, usa un soplete para caramelizar. Añade ralladura de limón, sal en escamas y canela."
        ],
        natiTip: "Si quieres elevarla más, sirve con una cucharada de helado de horchata o vainilla al lado y un chorrito de licor de horchata.",
        accompanimentSuggestions: [
            { text: "Café solo", href: "#"},
            { text: "Vasito de horchata fría", href: "#"},
        ],
        prepTime: "30 min + 4h de frío",
        difficulty: "Media",
        servings: "Molde 22cm",
        href: "/recipes/tarta-horchata-fartons",
        dataAiHint: "horchata fartons cake",
        publishedAt: "2025-07-01",
    },
    {
        id: 'sandwich-pollo-asado-citrus-alioli-lima',
        title: "Sándwich Pollo Asado al Cítrus y Alioli de Lima con Toque Cañero",
        quote: "“Cuando el pollo se pone playero y el alioli se vuelve rockstar, el bocado no perdona.” 🍋🌶️",
        description: "Este sándwich es puro fuego y frescura, una fiesta de sabores que no pide permiso. El pollo marinado al cítrus te trae ese toque jugoso y refrescante, mientras que el alioli de lima con chipotle le pone la banda sonora picante y cremosa que lo convierte en un hit. Entre pan brioche dorado y suave, cada bocado es un viaje playero con actitud rockera.",
        image: "https://natirecetascaseras.wordpress.com/wp-content/uploads/2025/08/sandwich-pollo-asado-al-citrus-y-alioli-de-lima-con-toque-canero.jpg",
        image2: "https://natirecetascaseras.wordpress.com/wp-content/uploads/2025/08/sandwich-pollo-asado-al-citrus-y-alioli-de-lima-con-toque-canero-1.jpg",
        tags: ["Comidas", "Cenas", "Pollo", "Fácil"],
        ingredients: [
            "2 pechugas de pollo deshuesadas",
            "Zumo de 1 naranja",
            "Zumo de 1 limón verde (lima)",
            "2 dientes de ajo picados",
            "1 cucharadita de comino molido",
            "Sal y pimienta al gusto",
            "4 panes brioche o molletes",
            "1 aguacate maduro en láminas",
            "1/2 cebolla roja encurtida (vinagre de manzana, azúcar y sal, 15 min)",
            "1 puñado de rúcula fresca",
            "1 pepino en rodajas finas",
            "2 cucharadas de queso fresco desmenuzado (tipo cotija o feta)",
            "1/2 taza de cilantro fresco picado",
            "Para el alioli de lima y chipotle: 1/2 taza de mayonesa, 1 diente de ajo, ralladura y zumo de 1 lima, 1 chile chipotle picado, sal"
        ],
        steps: [
            "Marinado del pollo: Mezcla el zumo de naranja, limón, ajo, comino, sal y pimienta. Marina las pechugas mínimo 1 hora.",
            "Asa las pechugas en sartén o parrilla hasta que estén doradas y jugosas. Reserva.",
            "Mientras, prepara el alioli: mezcla la mayonesa con ajo, ralladura y zumo de lima, chipotle picado y sal. Bate bien y refrigera.",
            "Prepara la cebolla encurtida rápida mezclando vinagre de manzana, azúcar y sal. Añade la cebolla en juliana y deja 15 minutos.",
            "Tuesta ligeramente los panes brioche.",
            "Monta el sándwich: unta alioli generosamente en el pan, coloca la pechuga, luego el aguacate, la cebolla encurtida, rúcula, pepino, cilantro y queso fresco por encima.",
            "Cierra y aprieta con ganas."
        ],
        natiTip: "Si quieres un plus, añade un chorrito de miel al marinado para un contraste dulce-picante que es pura fiesta.",
        href: "/recipes/sandwich-pollo-asado-citrus-alioli-lima",
        dataAiHint: "chicken sandwich citrus",
        publishedAt: "2025-08-18"
    },
    {
        id: 'salsa-miel-mostaza-ahumada',
        title: "Salsa de Miel y Mostaza con Toque Ahumado",
        description: "Una mezcla cremosa, brillante y con carácter: dulce por la miel, intensa por la mostaza, profunda por el toque ahumado. Esta salsa no es una simple acompañante… ¡es la que convierte una receta normal en un escándalo de sabor!",
        image: "https://natirecetascaseras.wordpress.com/wp-content/uploads/2025/08/salsa-de-miel-y-mostaza-con-toque-ahumado-e28093-facil-rapida-y-deliciosa-1.jpg",
        image2: "https://natirecetascaseras.wordpress.com/wp-content/uploads/2025/08/salsa-de-miel-y-mostaza-con-toque-ahumado-e28093-facil-rapida-y-deliciosa-.jpg",
        tags: ["Salsas y Guarniciones", "Fácil", "Rápido"],
        ingredients: [
            "3 cucharadas de miel",
            "2 cucharadas de mostaza antigua (de grano)",
            "1 cucharadita de mostaza de Dijon",
            "1 cucharadita de zumo de limón",
            "1/2 cucharadita de pimentón ahumado",
            "1 pizca de sal",
            "1 cucharadita de aceite de oliva virgen extra"
        ],
        steps: [
            "En un bol pequeño, mezcla las dos mostazas con el zumo de limón y el pimentón.",
            "Añade la miel poco a poco, batiendo con una cuchara de madera.",
            "Incorpora el aceite y una pizquita de sal. Bate hasta que emulsione.",
            "Prueba, sonríe y ajusta si hace falta (más dulce, más punzante, más picante… lo que te diga el cuerpo)."
        ],
        natiTip: "Mézclala con un poco de yogur griego para hacer una versión más suave y cremosa ideal para dipear crudités o chips de boniato.",
        variations: [
            "Añade un ajo asado machacado para un sabor más profundo.",
            "Cámbiala con sirope de dátil si quieres que sea vegana.",
            "Agrega unas gotas de tabasco si buscas picantito sexy."
        ],
        accompanimentSuggestions: [
            { text: "Pollo al horno o a la plancha", href: "#"},
            { text: "Verduras asadas (calabaza, zanahoria...)", href: "#"},
            { text: "Ensaladas con queso curado", href: "#"},
            { text: "Bocadillos con fiambres potentes", href: "#"}
        ],
        href: "/recipes/salsa-miel-mostaza-ahumada",
        dataAiHint: "honey mustard sauce",
        publishedAt: "2025-08-12"
    },
    {
        id: 'peramisu-tiramisu-peras-vino',
        title: "Tiramisú de Peras al Vino con Especias – El Peramisu™ más canalla",
        quote: "«La fruta madura, el vino caliente… y el postre con más peligro que una mirada de reojo.» 😈🍷",
        description: "Este no es un tiramisú cualquiera. Es un postre jugoso, especiado, con peras al vino tinto y un toque canalla que te acaricia y te muerde. Tiene capas de mascarpone ligero, galletas de almendra empapadas en vino especiado y ese dulzor descarado que deja huella. No apto para almas sosas.",
        image: "https://natirecetascaseras.wordpress.com/wp-content/uploads/2025/08/tiramisu-de-peras-al-vino-con-especias-e28093-el-peramisue284a2-mas-canalla-2.jpg",
        image2: "https://natirecetascaseras.wordpress.com/wp-content/uploads/2025/08/tiramisu-de-peras-al-vino-con-especias-e28093-el-peramisue284a2-mas-canalla-1.jpg",
        tags: ["Postres", "La familia misú", "Fruta", "Vino"],
        ingredients: [
            "Para las peras: 3 peras conferencia, 500 ml de vino tinto, 80 g de azúcar moreno, 1 rama de canela, 3 clavos, 2 vainas de cardamomo, 1 piel de naranja, 1 estrella de anís, chorrito de brandy (opcional).",
            "Para la crema: 250 g de mascarpone, 200 ml de nata para montar (35% MG), 2 cucharadas de azúcar glas, 1 cucharadita de esencia de vainilla.",
            "Para montar: 12-14 galletas de almendra o savoiardi, Cacao en polvo, Almendras laminadas."
        ],
        steps: [
            "Pela y corta las peras. Ponlas en un cazo con el vino, azúcar, especias y piel de naranja. Cocina a fuego lento 25-30 min.",
            "Saca las peras y reduce el vino otros 10 min hasta que quede como un almíbar. Cuela.",
            "Monta la nata con el azúcar y la vainilla. Añade el mascarpone y bate suavemente hasta obtener una crema firme. Refrigera.",
            "Moja las galletas en el vino reducido y monta capas en vasitos: galleta, crema, peras troceadas. Repite y termina con crema.",
            "Decora con cacao, almendras y, si quieres, pera fresca. Enfría al menos 4 horas."
        ],
        natiTip: "Guarda un poquito del vino reducido y mézclalo con una cucharada de mermelada de frutos rojos. Calienta y sirve como sirope por encima… y ya no responde nadie de sus actos.",
        variations: [
            "Hazlo sin alcohol con mosto especiado o zumo de uva.",
            "Sustituye las galletas por bizcochos caseros de chocolate o pan de especias.",
            "Añade una capa crujiente de frutos secos caramelizados entre capas."
        ],
        accompanimentSuggestions: [
            { text: "Copita de brandy o vino dulce", href: "#" },
            { text: "Café negro fuerte", href: "#" },
            { text: "Vermut rojo con piel de naranja", href: "#" }
        ],
        prepTime: "50 min + 4h frío",
        difficulty: "Media",
        servings: "6-8 vasitos",
        href: "/recipes/peramisu-tiramisu-peras-vino",
        dataAiHint: "pear tiramisu wine",
        publishedAt: "2025-08-03"
    },
    {
        id: 'pan-de-semillas-miel-frutos-secos',
        title: "Pan de semillas con miel y frutos secos – tierno, nutritivo y congelable",
        quote: "¿Pan casero que aguanta en el congelador, lleva frutos secos, semillas y además está buenísimo? Sí, existe, y lo haces tú en casa.",
        description: "Este pan es perfecto para cortar en rebanadas, tostarlo y acompañarlo con dulce o salado. Lleva pipas, anacardos, lino y un toque de miel que lo hace suave, jugoso y lleno de energía. Ideal para desayunar, merendar o presumir de pan en redes. 🥰",
        image: "https://natirecetascaseras.wordpress.com/wp-content/uploads/2020/02/dsc03241-2.jpg",
        tags: ["Panes", "Fácil", "Semillas"],
        ingredients: [
            "25 g de levadura fresca",
            "275 ml de leche de avena tibia",
            "500 g de harina de trigo (puedes usar integral o mezcla)",
            "1 cucharadita de sal",
            "50 g de anacardos picados",
            "25 g de semillas de lino",
            "50 g de pipas de calabaza + extra para decorar",
            "3 cucharadas de miel",
            "3 cucharaditas de aceite de oliva virgen extra",
            "1 huevo (para pincelar)"
        ],
        steps: [
            "Activa la levadura: disuélvela en la leche de avena tibia con una pizca de azúcar si quieres. Deja reposar 10 minutos hasta que haga espumita.",
            "En un bol grande (o en la amasadora), mezcla la harina con la sal. Añade las semillas y frutos secos: lino, pipas y anacardos.",
            "Agrega la mezcla de levadura activada, el aceite de oliva y la miel. Amasa hasta conseguir una masa homogénea y elástica (unos 10-15 minutos en máquina, algo más a mano).",
            "Unta un bol limpio con un poco de aceite. Mete la masa, cúbrela con papel film y deja levar hasta que doble su tamaño (aprox. 1 hora, según la temperatura ambiente).",
            "Enharina un poco la mesa, vuelca la masa, aplánala suavemente y forma un rulo.",
            "Coloca el rulo en un molde de 27 x 11 x 7 cm previamente engrasado. Tápalo con un trapo bonito y deja que leve de nuevo unos 30-40 minutos.",
            "Cuando haya subido, pincela con huevo batido y decora con pipas de calabaza por encima.",
            "Hornea a 180 ºC con calor arriba y abajo durante 30 minutos, o hasta que al pinchar con un palillo salga limpio.",
            "Deja enfriar sobre una rejilla. Corta en rebanadas y congélalo perfectamente, porque este pan aguanta como un campeón y se descongela suave."
        ],
        natiTip: "¿Quieres que el pan te quede más jugoso aún? Después de hornear, tápalo con un trapo limpio mientras enfría. Así retiene la humedad y la corteza queda tiernita. Y si lo tuestas al día siguiente… se convierte en desayuno celestial.",
        prepTime: "2h",
        difficulty: "Fácil",
        href: "/recipes/pan-de-semillas-miel-frutos-secos",
        dataAiHint: "seed bread honey",
        publishedAt: "2025-06-18",
        videoUrl: "https://youtu.be/pejF9LKqyCk"
    },
    {
        id: 'pan-de-espinacas-esponjoso',
        title: "Pan de Espinacas Esponjoso",
        description: "Un pan original y delicioso con un color vibrante y textura esponjosa. Perfecto para un brunch, acompañar tus comidas o simplemente disfrutar de un bocado diferente y nutritivo.",
        image: "https://natirecetascaseras.wordpress.com/wp-content/uploads/2025/05/gemini_generated_image_rgz6strgz6strgz6.jpg",
        image2: "https://natirecetascaseras.wordpress.com/wp-content/uploads/2025/05/gemini_generated_image_vz446gvz446gvz44.jpg",
        tags: ["Panes", "Vegano", "Fácil"],
        ingredients: [
            "400 g de harina de fuerza",
            "150 g de espinacas frescas",
            "10 g de levadura fresca (o 3.5 g de levadura seca)",
            "200 ml de agua tibia",
            "1 cucharadita de sal",
            "1 cucharadita de azúcar",
            "30 ml de aceite de oliva virgen extra",
            "Opcional: Semillas de sésamo o chía"
        ],
        steps: [
            "Escalda y tritura las espinacas hasta obtener un puré fino. Escúrrelas muy bien.",
            "Activa la levadura en agua tibia con azúcar durante 5-10 minutos.",
            "En un bol, mezcla harina y sal. Añade la levadura, el puré de espinacas y el aceite. Amasa 10-15 min hasta que esté elástica.",
            "Forma una bola, ponla en un bol aceitado, tapa y deja levar 1 hora o hasta que duplique su tamaño.",
            "Desgasifica la masa, dale forma y colócala en un molde o bandeja.",
            "Cubre y deja levar otros 30-45 minutos.",
            "Precalienta el horno a 200°C. Pincela con agua y espolvorea semillas (opcional).",
            "Hornea 25-35 minutos. Deja enfriar completamente sobre una rejilla."
        ],
        accompanimentSuggestions: [
            { text: "Tostadas con aceite y tomate", href: "#" },
            { text: "Sandwiches con hummus o aguacate", href: "#" },
            { text: "Para mojar en sopas o cremas", href: "#" },
            { text: "Con huevos revueltos o salmón ahumado", href: "#" }
        ],
        prepTime: "2.5h",
        difficulty: "Media",
        servings: "1 pan",
        href: "/recipes/pan-de-espinacas-esponjoso",
        dataAiHint: "spinach bread",
        publishedAt: "2025-06-16"
    },
    {
        id: 'zumo-verde-refrescante-menta-lima',
        title: "Zumo Verde Refrescante con Menta y Lima",
        description: "Dale un toque fresco y cítrico a tu zumo verde matutino. Esta deliciosa variación incorpora menta refrescante y un toque de lima para una experiencia revitalizante y llena de sabor. ¡Una manera diferente y deliciosa de obtener tus dosis diarias de vitaminas y energía!",
        image: "https://natirecetascaseras.wordpress.com/wp-content/uploads/2025/05/zumo-verde-refrescante-con-menta-y-lima-by-nati-recetas-caseras-2.jpeg",
        image2: "https://natirecetascaseras.wordpress.com/wp-content/uploads/2025/05/zumo-verde-refrescante-con-menta-y-lima-by-nati-recetas-caseras.jpeg",
        tags: ["Desayunos", "Bebidas", "Saludable", "Vegano"],
        ingredients: [
            "60 g de espinacas frescas",
            "1/2 manzana verde mediana",
            "2 tallos de apio medianos",
            "1/2 lima (pelada, sin la parte blanca)",
            "5-6 hojas de menta fresca",
            "1 cucharadita de semillas de chía (opcional)",
            "50-100 ml de agua de coco (opcional)"
        ],
        steps: [
            "Lava cuidadosamente todos los ingredientes.",
            "Corta la manzana y el apio en trozos más pequeños.",
            "Pela la lima, retirando la parte blanca.",
            "Introduce las espinacas, la manzana, el apio, la lima y las hojas de menta en la licuadora.",
            "Si lo deseas, añade las semillas de chía y el agua de coco.",
            "Licua hasta obtener una consistencia suave. Si es necesario, añade un poco de agua filtrada.",
            "Prueba y ajusta el sabor añadiendo un poco más de lima o menta si lo prefieres.",
            "Sirve inmediatamente para disfrutar de su frescura."
        ],
        accompanimentSuggestions: [
            { text: "Unas almendras o nueces", href: "#" },
            { text: "Un yogur natural", href: "#" },
            { text: "Unas rodajas de naranja", href: "#" }
        ],
        prepTime: "10 min",
        difficulty: "Muy fácil",
        servings: "1-2 personas",
        href: "/recipes/zumo-verde-refrescante-menta-lima",
        dataAiHint: "green juice mint lime",
        publishedAt: "2025-05-01"
    },
    {
        id: 'trenza-de-frutas-y-queso-crema',
        title: "Trenza de Frutas y Queso Crema: Delicia de Hojaldre Fresca y Colorida",
        description: "Una exquisita trenza de hojaldre rellena de una suave y dulce crema de queso y una variedad de frutas frescas y jugosas, como fresas, kiwis y arándanos, que añaden un toque vibrante y lleno de sabor. Ideal para desayunos, meriendas o como postre ligero.",
        image: "https://natirecetascaseras.wordpress.com/wp-content/uploads/2025/04/gemini_generated_image_tux7xwtux7xwtux7.jpeg",
        image2: "https://natirecetascaseras.wordpress.com/wp-content/uploads/2025/04/gemini_generated_image_7jzquw7jzquw7jzq-1.jpeg",
        tags: ["Postres", "Desayunos", "Fruta", "Hojaldre"],
        ingredients: [
            "1 lámina de hojaldre rectangular (230-250 g)",
            "250 g de queso crema (tipo Philadelphia)",
            "80 g de azúcar glas",
            "1 cucharadita de extracto de vainilla",
            "200-250 g de frutas frescas variadas (fresas, arándanos, kiwi, etc.)",
            "1 huevo batido (para pincelar)",
            "Opcional: Azúcar glas para espolvorear, mermelada de albaricoque para dar brillo"
        ],
        steps: [
            "Precalienta el horno a 180°C. Prepara una bandeja con papel de hornear.",
            "En un bol, bate el queso crema con el azúcar glas y la vainilla hasta obtener una crema suave.",
            "Extiende el hojaldre. Coloca la crema de queso en el centro a lo largo, dejando márgenes.",
            "Reparte las frutas cortadas sobre la crema.",
            "Corta tiras diagonales en ambos lados del relleno. Trenza la masa, alternando las tiras de cada lado sobre el relleno.",
            "Pincela la trenza con huevo batido.",
            "Hornea durante 20-25 minutos, o hasta que esté dorada.",
            "Opcional: Pincela con mermelada de albaricoque caliente y espolvorea con azúcar glas antes de servir."
        ],
        variations: [
            "Frutas de Verano: Fresas, melocotón, albaricoque, arándanos.",
            "Frutas Tropicales: Mango, kiwi, piña.",
            "Frutos del Bosque: Frambuesas, moras, arándanos.",
            "Añadir un toque cítrico: Ralladura de limón o naranja a la crema de queso."
        ],
        accompanimentSuggestions: [
            { text: "Nata montada o crema batida", href: "#" },
            { text: "Yogur natural o griego", href: "#" },
            { text: "Helado de vainilla", href: "#" }
        ],
        prepTime: "40 min",
        difficulty: "Fácil",
        servings: "6-8 porciones",
        href: "/recipes/trenza-de-frutas-y-queso-crema",
        dataAiHint: "fruit cheese pastry braid",
        publishedAt: "2025-04-30"
    },
    {
        id: 'mandarinas-en-almibar',
        title: "Conserva Mandarinas en Almíbar: Receta Fácil",
        description: "Una forma maravillosa de conservar esta fruta cítrica, permitiéndonos disfrutar de su dulzura y frescura en cualquier momento del año. Perfectas para postres, acompañamientos o simplemente como un bocado dulce y natural.",
        image: "https://natirecetascaseras.wordpress.com/wp-content/uploads/2025/04/gemini_generated_image_5awsm45awsm45aws-1.jpeg",
        image2: "https://natirecetascaseras.wordpress.com/wp-content/uploads/2025/04/gemini_generated_image_a3b2ija3b2ija3b2.jpeg",
        tags: ["Conservas", "Postres", "Fruta", "Mandarina"],
        ingredients: [
            "1 kg de mandarinas firmes y frescas",
            "500 g de azúcar",
            "500 ml de agua",
            "El zumo de medio limón",
            "Opcional: 1 rama de canela, unos clavos de olor o un trozo de piel de limón"
        ],
        steps: [
            "Prepara las mandarinas: Lávalas y pélalas, retirando la membrana blanca. Puedes separarlas en gajos.",
            "Prepara el almíbar: En una olla grande, hierve el agua y el azúcar hasta que se disuelva.",
            "Añade el zumo de limón y los aromatizantes (si los usas).",
            "Cuece las mandarinas: Añade las mandarinas al almíbar y cocina a fuego bajo 20-30 minutos, hasta que estén tiernas pero mantengan su forma.",
            "Enfriar en el almíbar: Deja que las mandarinas se enfríen completamente dentro del almíbar.",
            "Envasar: Introduce las mandarinas en tarros esterilizados y cúbrelas con el almíbar.",
            "Sella los tarros: Limpia los bordes, cierra herméticamente y, si quieres, procesa al baño María para mayor duración."
        ],
        natiTip: "Son ideales para enriquecer yogures, helados o incluso como relleno de tartas.",
        variations: [
            "Acompañamiento para helados, yogures, tartas, bizcochos.",
            "Sobre tostadas, con queso fresco o en un bowl de granola.",
            "El almíbar puede utilizarse para endulzar cócteles.",
            "Con carnes asadas (cerdo, pato) para un contraste agridulce.",
            "Rellenos de pasteles y tartaletas."
        ],
        prepTime: "50 min",
        difficulty: "Fácil",
        servings: "2-3 tarros",
        href: "/recipes/mandarinas-en-almibar",
        dataAiHint: "candied tangerines",
        publishedAt: "2025-04-20"
    },
    {
        id: 'compota-de-manzana-aromatica',
        title: "Compota de Manzana: Receta Irresistible y Aromática",
        description: "Una compota reconfortante y aromática, perfecta para desayunos, postres o como acompañamiento de platos salados. La combinación de manzanas dulces con especias cálidas crea un sabor irresistible.",
        image: "https://natirecetascaseras.wordpress.com/wp-content/uploads/2025/03/gemini_generated_image_ts6b46ts6b46ts6b.jpg",
        image2: "https://natirecetascaseras.wordpress.com/wp-content/uploads/2025/03/gemini_generated_image_2f2ztw2f2ztw2f2z.jpg",
        tags: ["Conservas", "Postres", "Fácil", "Vegano"],
        ingredients: [
            "1 kg de manzanas (preferiblemente variedades dulces y jugosas)",
            "1/2 taza de agua",
            "1/2 taza de panela (o azúcar moreno)",
            "1 cucharadita de canela en polvo",
            "1/2 cucharadita de cardamomo molido",
            "2 anís estrellados"
        ],
        steps: [
            "Preparar las manzanas: Lava, pela y descorazona las manzanas. Córtalas en trozos medianos.",
            "Cocinar las manzanas: Coloca las manzanas en una olla grande junto con el agua. Cocina a fuego medio-bajo hasta que las manzanas comiencen a ablandarse, aproximadamente 10 minutos.",
            "Añadir especias y panela: Agrega la panela, la canela, el cardamomo y el anís estrellado. Remueve bien para combinar todos los ingredientes.",
            "Cocinar a fuego lento: Reduce el fuego a bajo y cocina a fuego lento durante 20-30 minutos, o hasta que las manzanas estén muy tiernas y la compota haya espesado. Remueve ocasionalmente para evitar que se pegue.",
            "Triturar (opcional): Si prefieres una compota más suave, puedes triturarla con una batidora de mano o un procesador de alimentos.",
            "Retirar el anís estrellado: Retira los anís estrellados antes de servir.",
            "Servir: Sirve la compota caliente o fría."
        ],
        variations: [
            "Puedes añadir otras especias, como clavo de olor o nuez moscada.",
            "Si no tienes panela, puedes usar azúcar blanco o miel.",
            "Para una compota más cremosa, puedes añadir una cucharada de mantequilla al final de la cocción."
        ],
        accompanimentSuggestions: [
            { text: "Yogur o helado", href: "#" },
            { text: "Pan tostado o galletas", href: "#" },
            { text: "Avena o granola", href: "#" },
            { text: "Carnes asadas, especialmente cerdo o pollo", href: "#" }
        ],
        prepTime: "45 min",
        difficulty: "Fácil",
        href: "/recipes/compota-de-manzana-aromatica",
        dataAiHint: "apple compote",
        publishedAt: "2025-03-30"
    },
    {
        id: 'mermelada-pimientos-rojos-asados',
        title: "Mermelada de Pimientos Rojos Asados: Receta Fácil y Sabrosa",
        description: "Esta mermelada combina la dulzura natural de los pimientos rojos asados con el toque agridulce y complejo del vinagre balsámico, creando una explosión de sabor. Perfecta para acompañar quesos, carnes, patés o para dar un toque gourmet a tus tostadas.",
        image: "https://natirecetascaseras.wordpress.com/wp-content/uploads/2025/04/gemini_generated_image_4t7d8p4t7d8p4t7d.jpeg",
        image2: "https://natirecetascaseras.wordpress.com/wp-content/uploads/2025/04/gemini_generated_image_n3npidn3npidn3np.jpeg",
        tags: ["Conservas", "Pimientos", "Aperitivos", "Vegano"],
        ingredients: [
            "750 g de pimientos rojos",
            "250 g de azúcar moreno",
            "100 ml de vinagre balsámico de buena calidad",
            "El zumo de 1/2 limón",
            "Una pizca de sal",
            "Opcional: 1 guindilla pequeña sin semillas picada finamente"
        ],
        steps: [
            "Asar los pimientos en el horno a 200°C hasta que la piel esté ennegrecida.",
            "Una vez fríos, pelar, despepitar y cortar en tiras.",
            "En una olla, combinar los pimientos, azúcar moreno, vinagre balsámico, zumo de limón y sal (y guindilla si se usa).",
            "Llevar a ebullición, luego reducir a fuego lento y cocinar 30-40 minutos, removiendo con frecuencia, hasta que espese.",
            "Envasar en caliente en tarros esterilizados."
        ],
        natiTip: "Pruébala con huevos fritos, en hamburguesas gourmet o como base para salsas agridulces. ¡Es increíblemente versátil!",
        servings: "2-3 tarros medianos",
        href: "/recipes/mermelada-pimientos-rojos-asados",
        dataAiHint: "red pepper jam",
        publishedAt: "2025-04-21"
    },
    {
        id: 'mini-volcanes-espinacas-huevo',
        title: "Mini Volcanes de Espinacas y Huevo con Corazón de Queso",
        description: "Divertidos mini volcanes de hojaldre rellenos de espinacas salteadas y un huevo cremoso, con un corazón fundido de queso. Una receta original y sabrosa para un desayuno, brunch o cena ligera con un toque especial.",
        image: "https://natirecetascaseras.wordpress.com/wp-content/uploads/2025/04/gemini_generated_image_y8aegmy8aegmy8ae.jpeg",
        image2: "https://natirecetascaseras.wordpress.com/wp-content/uploads/2025/04/gemini_generated_image_teli28teli28teli.jpeg",
        tags: ["Desayunos", "Cenas", "Fácil", "Hojaldre"],
        ingredients: [
            "1 lámina de hojaldre rectangular (aproximadamente 25×40 cm)",
            "200g de espinacas frescas, lavadas y bien escurridas",
            "1 diente de ajo mediano, picado finamente",
            "2 huevos grandes (uno por volcán)",
            "50g de queso rallado (cheddar, mozzarella, Gruyère, o mezcla)",
            "2 cucharadas de leche entera o nata líquida para cocinar (opcional)",
            "2 cucharadas de aceite de oliva virgen extra",
            "Sal fina al gusto",
            "Pimienta negra recién molida al gusto",
            "1 huevo mediano, batido, para pintar el hojaldre"
        ],
        steps: [
            "Precalienta el horno a 200°C (con calor arriba y abajo).",
            "En una sartén grande a fuego medio, calienta el aceite y sofríe el ajo. Incorpora las espinacas y cocina hasta que se reduzcan. Salpimienta al gusto.",
            "Desenrolla el hojaldre y corta 6-8 círculos de 8-10 cm. Haz un corte circular interior en cada uno sin cortar la base para crear el borde.",
            "Coloca los círculos en una bandeja de horno. Distribuye las espinacas dentro del hueco, haz un hueco en el centro y casca un huevo en cada uno.",
            "Espolvorea con queso rallado. Si quieres, añade una cucharadita de leche sobre el huevo.",
            "Pinta los bordes del hojaldre con huevo batido.",
            "Hornea durante 12-18 minutos, hasta que el hojaldre esté dorado y el huevo a tu gusto.",
            "Sirve caliente."
        ],
        variations: [
            "Con carne: Añade trozos pequeños de bacon crujiente, jamón serrano picado o salchicha desmenuzada a las espinacas.",
            "Vegetariana con champiñones: Sustituye parte de las espinacas por champiñones laminados y salteados.",
            "Con tomate cherry: Añade cuartos de tomate cherry junto con las espinacas.",
            "Aromatizado: Incorpora hierbas frescas como cebollino o perejil a las espinacas.",
            "Queso diferente: Experimenta con queso de cabra desmenuzado o un queso azul suave."
        ],
        servings: "6-8 mini volcanes",
        href: "/recipes/mini-volcanes-espinacas-y-huevo",
        dataAiHint: "spinach egg puff pastry",
        publishedAt: "2025-04-16"
    },
    {
        id: 'pan-rustico-arandanos-pistachos',
        title: "Pan Rústico con Arándanos y Pistachos: Receta Fácil",
        description: "Deleita tus sentidos con este pan rústico, una combinación exquisita de la dulzura jugosa de los arándanos y el toque crujiente y ligeramente salado de los pistachos. Su miga tierna y su corteza dorada lo convierten en el acompañamiento perfecto para tus desayunos, meriendas o incluso como un regalo horneado con cariño.",
        image: "https://natirecetascaseras.wordpress.com/wp-content/uploads/2025/04/gemini_generated_image_lopcgolopcgolopc.jpeg",
        image2: "https://natirecetascaseras.wordpress.com/wp-content/uploads/2025/04/gemini_generated_image_kw3qcukw3qcukw3q.jpeg",
        tags: ["Panes", "Fácil", "Arándanos", "Pistachos"],
        ingredients: [
            "300 g de harina de trigo de fuerza",
            "7 g de levadura seca de panadero",
            "1 cucharadita de sal",
            "200 ml de agua tibia (aproximadamente 30-35°C)",
            "50 g de arándanos frescos o congelados (si son congelados, no los descongeles)",
            "50 g de pistachos pelados y ligeramente picados",
            "1 cucharada de aceite de oliva virgen extra (para engrasar)"
        ],
        steps: [
            "Activar la levadura: En un bol pequeño, disuelve la levadura seca en el agua tibia con una pizca de azúcar. Deja reposar durante 5-10 minutos hasta que se forme una espuma en la superficie.",
            "Mezclar los ingredientes secos: En un bol grande, mezcla la harina de trigo y la sal.",
            "Incorporar los líquidos: Vierte la mezcla de levadura activada en el bol con la harina y mezcla hasta que no queden restos de harina seca.",
            "Añadir los frutos: Incorpora los arándanos y los pistachos picados a la masa, mezclando suavemente para distribuirlos.",
            "Primer levado: Cubre el bol y deja reposar en un lugar cálido durante 1-1.5 horas, o hasta que haya duplicado su tamaño.",
            "Dar forma al pan: Vuelca la masa en una superficie enharinada y dale forma redonda o alargada.",
            "Segundo levado: Coloca la masa en una olla de hierro engrasada o en una bandeja de horno. Cubre y deja reposar durante 30-45 minutos.",
            "Hornear: Precalienta el horno a 220°C. Si usas olla, hornea 30 min tapado y 15-20 min destapado. Si usas bandeja, hornea 30-35 min. El pan debe estar dorado y sonar hueco.",
            "Enfriar: Deja enfriar completamente sobre una rejilla antes de cortarlo."
        ],
        accompanimentSuggestions: [
            { text: "Mantequilla simple o aromatizada", href: "#" },
            { text: "Queso crema", href: "#" },
            { text: "Mermelada de frutos rojos", href: "#" }
        ],
        prepTime: "2.5h",
        difficulty: "Fácil",
        servings: "1 pan",
        href: "/recipes/pan-rustico-arandanos-pistachos",
        dataAiHint: "cranberry pistachio bread",
        publishedAt: "2025-05-03"
    },
    {
        id: 'panecillos-rubi-remolacha',
        title: "Panecillos Rubí: Receta Sorprendente con Remolacha",
        quote: "¿Cansado de los mismos panecillos de siempre? Prepárate para revolucionar tu mesa con una propuesta tan original como deliciosa.",
        description: "Estos Panecillos Rubí cautivarán tus ojos con su espectacular color y conquistarán tu paladar con una combinación sorprendente: la dulzura de la remolacha, el crujiente de las nueces y el aroma del romero. Un verdadero festín para los sentidos.",
        image: "https://natirecetascaseras.wordpress.com/wp-content/uploads/2025/05/gemini_generated_image_k7kizek7kizek7ki.jpeg",
        image2: "https://natirecetascaseras.wordpress.com/wp-content/uploads/2025/05/gemini_generated_image_2cxbez2cxbez2cxb.jpeg",
        tags: ["Panes", "Remolacha", "Vegano", "Fácil"],
        ingredients: [
            "500 g de harina de fuerza",
            "10 g de levadura fresca (o 3.5 g de seca)",
            "200 ml de agua tibia",
            "150 g de puré de remolacha cocida",
            "80 g de nueces peladas, troceadas",
            "1 cucharada de romero fresco picado",
            "1 cucharadita de sal",
            "1 cucharadita de azúcar",
            "2 cucharadas de aceite de oliva virgen extra"
        ],
        steps: [
            "Prepara el puré de remolacha triturándola hasta que esté fina.",
            "Activa la levadura en agua tibia con azúcar durante 5-10 minutos.",
            "En un bol grande, mezcla harina y sal. Añade la levadura activada, el puré de remolacha y el aceite. Amasa 10-15 minutos hasta obtener una masa elástica.",
            "Forma una bola, ponla en un bol aceitado, tapa y deja levar 1-1.5 horas hasta que duplique su tamaño.",
            "Desgasifica la masa, añade las nueces y el romero y amasa para distribuir.",
            "Divide la masa en 12-16 porciones, forma bolitas y colócalas en una bandeja de horno.",
            "Cubre y deja levar otros 30-45 minutos. Precalienta el horno a 200°C.",
            "Hornea 18-22 minutos hasta que estén dorados y suenen huecos. Deja enfriar en una rejilla."
        ],
        accompanimentSuggestions: [
            { text: "Tablas de quesos y embutidos", href: "#"},
            { text: "Hummus, patés o guacamole", href: "#"},
            { text: "Cremas de verduras o sopas", href: "#"},
        ],
        servings: "12-16 panecillos",
        href: "/recipes/panecillos-rubi-remolacha",
        dataAiHint: "beetroot bread rolls",
        publishedAt: "2025-06-03"
    },
    {
        id: 'yogur-de-coco-casero-vegano',
        title: "Yogur de Coco Casero Vegano: ¡El Paraíso Cremoso en tu Taza!",
        quote: "¿Cansado de los yogures sosos y sin vida? ¿Buscas una alternativa vegana que realmente te haga vibrar?",
        description: "¡Pues prepárate para descubrir el yogur de coco casero que te va a volar la cabeza! Es cremoso, delicioso y sorprendentemente fácil de hacer. Olvídate de los procesados y únete a la revolución del yogur natural. ¡Tu paladar te lo agradecerá!",
        image: "https://natirecetascaseras.wordpress.com/wp-content/uploads/2025/05/gemini_generated_image_i738b0i738b0i738.jpg",
        image2: "https://natirecetascaseras.wordpress.com/wp-content/uploads/2025/05/gemini_generated_image_weyxovweyxovweyx.jpg",
        tags: ["Desayunos", "Postres", "Vegano", "Yogur", "Coco"],
        ingredients: [
            "2 latas (400 ml cada una) de leche de coco entera y de buena calidad (más del 60% de grasa)",
            "2 cucharadas de almidón de maíz (Maicena)",
            "2-3 cucharadas de sirope de arce o agave",
            "1 cucharadita de extracto de vainilla",
            "2 cápsulas de probióticos veganos (o 2-3 cdas de otro yogur vegano con cultivos)"
        ],
        steps: [
            "Refrigera las latas de leche de coco boca abajo durante 24 horas para separar la crema.",
            "En una cacerola, pon solo la crema de coco sólida. Reserva el agua.",
            "En un bol, disuelve el almidón de maíz en 2-3 cucharadas del agua de coco reservada.",
            "Calienta la crema de coco a fuego medio-bajo. Añade la mezcla de almidón y el sirope. Remueve hasta que espese ligeramente, sin que hierva.",
            "Retira del fuego y deja enfriar a temperatura ambiente (38-43°C).",
            "Añade la vainilla y el polvo de las cápsulas de probióticos. Mezcla bien con una cuchara de madera.",
            "Vierte en frascos de cristal esterilizados, cúbrelos con una tela y deja fermentar a temperatura ambiente (22-26°C) durante 24-48 horas.",
            "Una vez tenga el sabor deseado, cierra los frascos y refrigera al menos 4 horas antes de consumir para que espese más."
        ],
        natiTip: "Si no tienes cápsulas de probióticos, puedes usar 2-3 cucharadas de un yogur vegano comercial con 'cultivos vivos' como iniciador. Asegúrate de que tu mezcla de coco esté tibia, no caliente, para no matar los probióticos. ¡La temperatura es la clave!",
        prepTime: "20 min + fermentación",
        difficulty: "Media",
        servings: "2-3 raciones",
        href: "/recipes/yogur-de-coco-casero-vegano",
        dataAiHint: "vegan coconut yogurt",
        publishedAt: "2024-06-19"
    },
    {
        id: 'desayuno-mediterraneo-saludable',
        title: "Desayuno Mediterráneo Saludable: Energía y Sabor para Empezar el Día",
        description: "Un desayuno mediterráneo completo y delicioso con tostadas integrales, tomate fresco, jamón serrano y yogur, ideal para aquellos que buscan una comida saludable y sabrosa. Esta receta es una excelente manera de comenzar el día lleno de energía y nutrientes.",
        image: "https://natirecetascaseras.wordpress.com/wp-content/uploads/2025/03/gemini_generated_image_s3v3gos3v3gos3v3.jpg",
        image2: "https://natirecetascaseras.wordpress.com/wp-content/uploads/2025/03/gemini_generated_image_1zgolb1zgolb1zgo.jpg",
        tags: ["Desayunos", "Saludable", "Fácil", "Jamón Serrano"],
        ingredients: [
            "2 rebanadas de pan integral",
            "1 tomate maduro",
            "Aceite de oliva virgen extra",
            "Jamón serrano (al gusto)",
            "1 vaso de zumo de naranja recién exprimido",
            "1 yogur natural",
            "Un puñado de nueces",
            "Miel (opcional)"
        ],
        steps: [
            "Prepara las tostadas: Tuesta las rebanadas de pan integral hasta que estén doradas.",
            "Ralla el tomate: Ralla el tomate maduro y extiéndelo sobre las tostadas.",
            "Añade el aceite y el jamón: Rocía las tostadas con aceite de oliva virgen extra y coloca las lonchas de jamón serrano encima.",
            "Prepara el yogur: En un bol, vierte el yogur natural y añade las nueces. Si lo deseas, puedes endulzar con un poco de miel.",
            "Sirve el zumo: Exprime el zumo de naranja y sírvelo junto con las tostadas y el yogur."
        ],
        prepTime: "10 min",
        difficulty: "Muy fácil",
        servings: "1 persona",
        href: "/recipes/desayuno-mediterraneo-saludable",
        dataAiHint: "mediterranean breakfast toast",
        publishedAt: "2024-03-19"
    },
    {
        id: 'muffins-zanahoria-jengibre-coco',
        title: "Muffins de Zanahoria, Jengibre y Coco: ¡Un Desayuno Tropical y Especiado!",
        description: "Comienza tu día con una cálida explosión de sabor tropical y especiado que seguramente alegrará tu mañana. Estos muffins de zanahoria, jengibre y coco son una deliciosa reinterpretación del clásico muffin de zanahoria, ofreciéndote un toque exótico que probablemente adorarás. La zanahoria no solo aporta humedad y dulzor, sino que también simboliza un comienzo fresco, mientras que el jengibre añade un suave picante, y el coco rallado brinda una textura que te abrazará con cada bocado. ¡Prepara estos muffins y regálate un desayuno o merienda que será realmente inolvidable!",
        image: "https://natirecetascaseras.wordpress.com/wp-content/uploads/2025/03/gemini_generated_image_jbhyynjbhyynjbhy.jpg",
        image2: "https://natirecetascaseras.wordpress.com/wp-content/uploads/2025/03/gemini_generated_image_cp05qfcp05qfcp05.jpg",
        tags: ["Desayunos", "Postres", "Zanahoria", "Fácil"],
        ingredients: [
            "2 tazas de harina de trigo",
            "2 cucharaditas de polvo de hornear",
            "1 cucharadita de bicarbonato de sodio",
            "1/2 cucharadita de sal",
            "2 cucharaditas de canela en polvo",
            "1/2 cucharadita de jengibre en polvo",
            "1/4 cucharadita de nuez moscada en polvo",
            "1 taza de zanahoria rallada",
            "1/2 taza de coco rallado",
            "1/2 taza de nueces pecanas picadas (opcional)",
            "1/2 taza de azúcar moreno",
            "1/2 taza de aceite vegetal",
            "2 huevos",
            "1/2 taza de leche de coco"
        ],
        steps: [
            "Precalienta el horno a 180°C. Engrasa y enharina un molde para muffins.",
            "En un tazón grande, mezcla la harina, el polvo de hornear, el bicarbonato de sodio, la sal, la canela, el jengibre y la nuez moscada.",
            "En otro tazón, mezcla la zanahoria rallada, el coco rallado y las nueces pecanas (si las usas).",
            "En un tercer tazón, bate el azúcar moreno, el aceite, los huevos y la leche de coco.",
            "Vierte los ingredientes húmedos sobre los secos y mezcla hasta que estén combinados.",
            "Agrega la mezcla de zanahoria y coco y mezcla suavemente.",
            "Vierte la masa en los moldes para muffins y hornea durante 20-25 minutos, o hasta que estén dorados.",
            "Deja enfriar los muffins en el molde durante unos minutos antes de transferirlos a una rejilla para que se enfríen por completo."
        ],
        accompanimentSuggestions: [
            { text: "Glaseado de queso crema y coco rallado", href: "#" },
            { text: "Yogur griego con frutas frescas", href: "#" },
            { text: "Mantequilla de manzana", href: "#" }
        ],
        href: "/recipes/muffins-zanahoria-jengibre-coco",
        dataAiHint: "carrot ginger muffins",
        publishedAt: "2024-03-24"
    },
    {
        id: 'shakshuka-mediterranea',
        title: "Shakshuka Mediterránea: Un desayuno con carácter",
        description: "Un desayuno contundente y lleno de sabor, perfecto para un fin de semana relajado. Huevos pochados en una salsa de tomate especiada con pimientos, cebolla y aceitunas, una explosión de sabores mediterráneos. Este plato, que combina la suavidad de los huevos con la acidez del tomate y la riqueza de las aceitunas, no solo satisface el paladar, sino que también trae consigo un aire de celebración, recordándonos las cálidas mañanas en un café al aire libre. Acompañado de pan crujiente y quizás un toque de queso fresco, cada bocado se convierte en una experiencia que despierta los sentidos y invita a disfrutar de la vida con más calma y alegría.",
        image: "https://natirecetascaseras.wordpress.com/wp-content/uploads/2025/03/gemini_generated_image_x660rox660rox660-1.jpg",
        image2: "https://natirecetascaseras.wordpress.com/wp-content/uploads/2025/03/gemini_generated_image_gx2iqmgx2iqmgx2i.jpg",
        tags: ["Desayunos", "Fácil", "Comidas"],
        ingredients: [
            "2 cucharadas de aceite de oliva virgen extra",
            "1 cebolla mediana, picada",
            "1 pimiento rojo, picado",
            "2 dientes de ajo, picados",
            "1 lata (400g) de tomates triturados",
            "1 cucharadita de pimentón dulce",
            "1/2 cucharadita de comino molido",
            "1/4 cucharadita de cayena (opcional)",
            "Sal y pimienta al gusto",
            "4 huevos",
            "1/2 taza de aceitunas kalamata, sin hueso",
            "Perejil fresco picado (para decorar)",
            "Pan crujiente (para acompañar)"
        ],
        steps: [
            "Sofríe las verduras: Calienta el aceite de oliva en una sartén grande a fuego medio. Agrega la cebolla y el pimiento, y cocina hasta que estén tiernos. Añade el ajo y cocina por un minuto más.",
            "Prepara la salsa: Agrega los tomates triturados, el pimentón, el comino, la cayena (si la usas), la sal y la pimienta. Cocina a fuego lento durante 10-15 minutos, o hasta que la salsa se haya espesado ligeramente.",
            "Añade los huevos: Haz cuatro huecos en la salsa y casca los huevos dentro. Cocina a fuego lento durante 5-7 minutos, o hasta que las claras estén cocidas y las yemas aún estén ligeramente líquidas.",
            "Añade las aceitunas: Añade las aceitunas a la sartén y cocina por un minuto más.",
            "Sirve: Espolvorea con perejil fresco picado y sirve inmediatamente con pan crujiente para mojar."
        ],
        variations: [
            "Puedes añadir otras verduras, como berenjena o calabacín.",
            "Para un toque extra de sabor, añade queso feta desmenuzado.",
            "Si no te gustan las aceitunas kalamata, puedes usar otras aceitunas o omitirlas.",
            "Puedes cocinar los huevos hasta que la yema este completamente cocida."
        ],
        href: "/recipes/shakshuka-mediterranea",
        dataAiHint: "shakshuka breakfast",
        publishedAt: "2024-03-29"
    },
    {
        id: 'tortitas-caseras-esponjosas',
        title: "Tortitas Caseras Esponjosas: Receta Fácil para un Desayuno Delicioso",
        description: "Sumérgete en el arte de preparar tortitas caseras esponjosas con esta receta fácil y rápida que te hará despertar tus sentidos. Son ideales para un desayuno delicioso y lleno de versatilidad que te permitirá experimentar. ¡Descubre los acompañamientos e ideas irresistibles que transformarán cada bocado en una verdadera celebración!",
        image: "https://natirecetascaseras.wordpress.com/wp-content/uploads/2025/04/gemini_generated_image_hvmd8thvmd8thvmd.jpeg",
        image2: "https://natirecetascaseras.wordpress.com/wp-content/uploads/2025/04/gemini_generated_image_xwq1yrxwq1yrxwq1.jpeg",
        tags: ["Desayunos", "Fácil", "Postres"],
        ingredients: [
            "125 g de harina de trigo",
            "1 cucharadita de levadura en polvo (impulsor)",
            "1 pizca de sal",
            "1 cucharada de azúcar (opcional)",
            "1 huevo grande",
            "200 ml de leche",
            "25 g de mantequilla derretida (o aceite vegetal)"
        ],
        steps: [
            "En un bol grande, mezcla la harina, la levadura, la sal y el azúcar (si la usas).",
            "Haz un hueco en el centro y añade el huevo, la leche y la mantequilla derretida (o aceite).",
            "Bate con unas varillas hasta obtener una masa homogénea y sin grumos (no batas en exceso).",
            "Opcionalmente, deja reposar la masa 10-15 minutos.",
            "Calienta una sartén antiadherente a fuego medio-bajo y engrasa ligeramente.",
            "Vierte porciones de masa (1/4 de taza aprox.) y cocina 1-2 minutos por lado, hasta que estén doradas.",
            "Sirve calientes con tus acompañamientos favoritos."
        ],
        natiTip: "Considera añadir frutas como plátano o arándanos a la masa para un toque especial. Puedes preparar un sirope casero de frutas o chocolate para acompañar.",
        variations: [
            "Prueba diferentes tipos de harinas, como integral o de avena, para variaciones saludables.",
            "Añade canela o vainilla a la masa para un sabor adicional.",
            "Experimenta con diferentes tipos de leche, como almendra o coco, para variar el sabor."
        ],
        accompanimentSuggestions: [
            { text: "Frutas frescas (fresas, plátano, arándanos, etc.)", href: "#" },
            { text: "Sirope de arce", href: "#" },
            { text: "Miel", href: "#" },
            { text: "Nata montada", href: "#" },
            { text: "Chocolate fundido", href: "#" },
            { text: "Mermelada", href: "#" },
            { text: "Frutos secos picados", href: "#" },
            { text: "Yogur", href: "#" },
            { text: "Dulce de leche", href: "#" }
        ],
        href: "/recipes/tortitas-caseras-esponjosas",
        dataAiHint: "fluffy pancakes",
        publishedAt: "2024-04-14"
    },
    {
        id: 'huevos-rancheros-a-tu-bola',
        title: "Huevos Rancheros «A Tu Bola»: ¡El Desayuno que Te Despeina!",
        quote: "¿Estás harto de la monotonía? ¿Tu paladar pide guerra a primera hora? ¡Deja de lado los remilgos y prepárate para una explosión de sabor que te va a despertar hasta las ganas de vivir!",
        description: "Estos no son los Huevos Rancheros de tu abuela, estos son los que te ponen a bailar la Macarena antes del café. ¡A tope de power!",
        image: "https://natirecetascaseras.wordpress.com/wp-content/uploads/2025/05/huevos-rancheros-a-tu-bola-c2a1el-desayuno-que-te-despeina-by-nati-recetas-caseras-2.jpeg",
        image2: "https://natirecetascaseras.wordpress.com/wp-content/uploads/2025/05/huevos-rancheros-a-tu-bola-c2a1el-desayuno-que-te-despeina-by-nati-recetas-caseras.jpeg",
        tags: ["Desayunos", "Mexicana", "Fácil", "Comidas"],
        ingredients: [
            "1 lata de tomate triturado (400g) o 3-4 tomates maduros rallados",
            "1/2 cebolla morada (o normal), picada finita",
            "1-2 dientes de ajo, picados",
            "1 chile jalapeño (o serrano), sin semillas si no eres de riesgo, picado (o más si te atreves)",
            "Un chorrito de aceite de oliva virgen extra",
            "Sal y pimienta negra recién molida al gusto",
            "Una pizca de comino molido (opcional, pero le da el toque)",
            "Un chorrito de agua si queda muy espesa",
            "4 tortillas de maíz (pueden ser de trigo si no encuentras, pero el maíz es lo suyo)",
            "4 huevos XL (¡o los que te quepan!)",
            "Un poco de aceite para freír las tortillas y los huevos",
            "1 aguacate maduro, cortado en dados o láminas",
            "Cilantro fresco picado, a mansalva (o perejil si no te gusta el rollo cilantro)",
            "Queso fresco desmenuzado, queso feta o incluso un Manchego curado rallado (¡dale un toque cañí!)",
            "Crema agria, yogur griego natural o nata agria (para los que no son de fuego)",
            "Lima, cortada en gajos (¡el toque ácido que lo cambia todo!)",
            "Frijoles negros cocidos (de lata, ¡que estamos deprisa!), escurridos y enjuagados (opcional)"
        ],
        steps: [
            "Prepara la Salsa Cañera: En una sartén o cazo, calienta un chorrito de aceite a fuego medio. Sofríe la cebolla y el ajo hasta que estén blanditos y huelan de vicio (unos 5 minutos). Añade el jalapeño picado y el comino (si lo usas). Remueve un minuto. Incorpora el tomate triturado (o rallado). Salpimienta al gusto. Deja que burbujee a fuego lento durante unos 10-15 minutos, removiendo de vez en cuando, hasta que la salsa espese un poco y los sabores se fusionen. ¡Pruébala y ajusta la sal y el picante!",
            "Las Tortillas Crujientes: En una sartén grande y limpia, calienta un poco de aceite a fuego medio-alto. Pasa las tortillas rápidamente por el aceite (unos 15-30 segundos por cada lado) hasta que estén blanditas pero no crujientes del todo. Retíralas y colócalas sobre papel absorbente para quitar el exceso de aceite.",
            "Los Huevos Fritos: En la misma sartén (o en una limpia), con un poco más de aceite si es necesario, fríe los huevos uno a uno. A tu gusto: con la yema líquida para mojar o más cuajada si eres de los clásicos.",
            "Monta el Espectáculo: Coloca dos tortillas fritas en cada plato. Cubre generosamente cada tortilla con la salsa picante. Con cuidado, coloca un huevo frito encima de cada tortilla. Ahora viene la fiesta: esparce el aguacate, el queso, el cilantro. Si usas frijoles, ponlos también. Termina con un chorrito de crema agria (o yogur) y un gajo de lima al lado para exprimir justo antes de hincarle el diente."
        ],
        natiTip: "¡Personaliza el picante! Si te gusta el fuego infernal, no quites las semillas al jalapeño o añade un poco de guindilla en polvo. Si eres más suave, usa pimiento rojo en lugar de jalapeño. ¡Añade proteína extra! Un poco de chorizo picante frito, carne picada especiada o incluso unas tiras de pollo a la plancha pueden convertirlo en un plato único. ¡Queso al poder! Prueba con queso Cotija (si lo encuentras), Monterey Jack, o cualquier queso que se derrita bien y le dé un toque cremoso.",
        variations: [
            "¡Añade proteína extra! Un poco de chorizo picante frito, carne picada especiada o incluso unas tiras de pollo a la plancha pueden convertirlo en un plato único.",
            "¡Queso al poder! Prueba con queso Cotija (si lo encuentras), Monterey Jack, o cualquier queso que se derrita bien y le dé un toque cremoso."
        ],
        servings: "2 personas",
        href: "/recipes/huevos-rancheros-a-tu-bola",
        dataAiHint: "huevos rancheros breakfast",
        publishedAt: "2024-08-25"
    },
    {
        id: 'peras-asadas-queso-azul',
        title: "Peras Asadas, Apio Crujiente y Queso Azul Canalla",
        quote: "Mi abuela decía que las peras eran para postre… yo le puse rúcula, queso azul y nueces dulzonas y se lo sirvo de primero. ¡Va por ti, yaya!",
        description: "Una ensalada de contrastes potentes: dulzor suave de las peras asadas, lo punzante del queso azul, el crujiente inesperado del apio y el toque dulce de las nueces garrapiñadas. No es solo una ensalada… es un aperitivo canalla que grita “dale la vuelta a lo clásico”.",
        image: "https://natirecetascaseras.wordpress.com/wp-content/uploads/2025/08/peras-asadas-apio-crujiente-y-queso-azul-canalla-con-nueces-garrapinadas-y-rucula-rebelde.jpg",
        image2: "https://natirecetascaseras.wordpress.com/wp-content/uploads/2025/08/peras-asadas-apio-crujiente-y-queso-azul-canalla-con-nueces-garrapinadas-y-rucula-rebelde-1.jpg",
        tags: ["Ensaladas", "Fruta", "Queso Azul", "Fácil"],
        ingredients: [
            "2 peras maduras pero firmes (tipo conferencia)",
            "1 cucharadita de miel",
            "Un chorrito de aceite de oliva virgen extra",
            "1 pizca de sal",
            "1 rama de apio con sus hojas tiernas",
            "50 g de queso azul (Roquefort, Gorgonzola o similar)",
            "30 g de nueces garrapiñadas (caseras o compradas)",
            "Un puñado de rúcula fresca",
            "Para la vinagreta:",
            "2 cucharadas de aceite de oliva virgen extra",
            "1 cucharadita de mostaza de Dijon",
            "1 cucharadita de miel",
            "1 cucharada de vinagre de Jerez",
            "Sal y pimienta al gusto"
        ],
        steps: [
            "Asa las peras: Parte las peras por la mitad, quítales el corazón y colócalas en una bandeja. Riégalas con un poco de aceite, un chorrito de miel y una pizca de sal. Asa en horno precalentado a 180°C durante 20-25 minutos, hasta que estén doraditas y tiernas.",
            "Prepara la vinagreta: Mezcla todos los ingredientes en un bol pequeño hasta emulsionar bien. Ajusta de sal y pimienta. Reserva.",
            "Corta y prepara el resto: Corta el apio en láminas muy finas (usa mandolina si puedes). Pica las nueces garrapiñadas groseramente.",
            "Monta la ensalada: En un plato amplio, coloca un lecho de rúcula, encima las peras asadas tibias (puedes cortarlas en cuartos o dejarlas en mitades), el apio crujiente, migas generosas de queso azul y las nueces garrapiñadas. Termina con un buen chorro de vinagreta."
        ],
        natiTip: "✨ Si te gusta lo dulce-picante, añade a las peras un toque de pimienta negra recién molida antes de asarlas. Te sorprenderá el resultado. ✨ Y si quieres rizar el rizo… unas tiras muy finas de cáscara de limón confitado. ¡Boom!",
        variations: [
            "Cambia el queso azul por queso de cabra curado si no eres fan del azul.",
            "Añade granada fresca en otoño o uvas negras partidas en dos.",
            "Las nueces garrapiñadas se pueden sustituir por almendras tostadas con sal para un contraste más salado."
        ],
        servings: "2 personas",
        href: "/recipes/peras-asadas-queso-azul",
        dataAiHint: "pear blue cheese salad",
        publishedAt: "2024-08-11"
    },
    {
        id: 'ensalada-de-zanahorias-asadas-datiles-y-yogur',
        title: "Ensalada de Zanahorias Asadas, Dátiles y Yogur Especiado con Pistachos",
        quote: "La dulzura del dátil y el toque especiado del yogur son la pareja que no sabías que necesitabas.",
        description: "Una ensalada que combina el sabor dulce y profundo de las zanahorias asadas con la textura masticable de los dátiles, el frescor cremoso de un yogur con especias y el crujiente de pistachos. Un plato perfecto para sorprender con ingredientes sencillos pero con personalidad.",
        image: "https://natirecetascaseras.wordpress.com/wp-content/uploads/2025/08/ensalada-de-zanahorias-asadas-datiles-y-yogur-especiado-con-pistachos-1.jpg",
        image2: "https://natirecetascaseras.wordpress.com/wp-content/uploads/2025/08/ensalada-de-zanahorias-asadas-datiles-y-yogur-especiado-con-pistachos.jpg",
        tags: ["Ensaladas", "Yogur", "Fácil"],
        ingredients: [
            "3 zanahorias grandes, peladas y cortadas en bastones",
            "6 dátiles Medjool, sin hueso y picados en tiras",
            "150 g de yogur natural (puede ser griego o de cabra)",
            "1 cucharadita de comino molido",
            "1 cucharadita de canela en polvo",
            "Un puñado de pistachos pelados y tostados",
            "Aceite de oliva virgen extra",
            "Sal y pimienta negra"
        ],
        steps: [
            "Asa las zanahorias: Precalienta el horno a 200°C. Coloca las zanahorias en una bandeja con un chorrito de aceite, sal y pimienta. Asa durante 25 minutos hasta que estén tiernas y caramelizadas.",
            "Prepara el yogur especiado: Mezcla el yogur con el comino, la canela y una pizca de sal.",
            "Monta la ensalada: En una fuente coloca las zanahorias tibias, añade los dátiles picados y las nueces. Distribuye cucharadas del yogur especiado por encima.",
            "Termina con pistachos: Espolvorea los pistachos por encima para darle textura y un toque verde."
        ],
        natiTip: "Si quieres darle un puntito extra, añade un chorrito de miel por encima justo antes de servir. También puedes tostar ligeramente los dátiles en la sartén para intensificar su sabor.",
        variations: [
            "Cambia los pistachos por nueces o almendras tostadas.",
            "Añade un puñado de hojas de menta fresca para un frescor extra.",
            "Usa yogur con hierbas frescas picadas en lugar de especias para un perfil distinto."
        ],
        servings: "2 personas",
        href: "/recipes/ensalada-de-zanahorias-asadas-datiles-y-yogur",
        dataAiHint: "carrot date salad",
        publishedAt: "2024-08-12"
    },
    {
        id: 'ensalada-de-uvas-negras-queso-curado-y-apio',
        title: "Ensalada de Uvas Negras, Queso Curado y Apio con Vinagreta de Mostaza Antigua y Miel",
        quote: "La uva no solo es para el vino, también para dar caña a la ensalada. 🍷✨",
        description: "Esta ensalada juega con el contraste entre la dulzura y jugosidad de las uvas negras, el frescor crujiente del apio y el toque potente y salado del queso curado. La vinagreta de mostaza antigua y miel une todos los sabores con un punto dulce y picante, perfecta para un entrante con alma.",
        image: "https://natirecetascaseras.wordpress.com/wp-content/uploads/2025/08/ensalada-de-uvas-negras-queso-curado-y-apio-con-vinagreta-de-mostaza-antigua-y-miel-2.jpg",
        image2: "https://natirecetascaseras.wordpress.com/wp-content/uploads/2025/08/ensalada-de-uvas-negras-queso-curado-y-apio-con-vinagreta-de-mostaza-antigua-y-miel-1.jpg",
        tags: ["Ensaladas", "Fruta", "Fácil"],
        ingredients: [
            "200 g de uvas negras sin semillas, partidas por la mitad",
            "100 g de queso curado en lascas (puede ser manchego o similar)",
            "2 ramas de apio, cortadas en rodajas finas",
            "Hojas verdes (rúcula o canónigos) al gusto",
            "Para la vinagreta:",
            "1 cucharada de mostaza antigua",
            "1 cucharada de miel",
            "2 cucharadas de vinagre de manzana o Jerez",
            "3 cucharadas de aceite de oliva virgen extra",
            "Sal y pimienta al gusto"
        ],
        steps: [
            "Prepara la vinagreta: Mezcla la mostaza, miel y vinagre en un bol pequeño. Añade el aceite poco a poco batiendo hasta emulsionar. Salpimienta al gusto.",
            "Lava y parte las uvas: Córtalas por la mitad para facilitar la degustación y liberar jugos.",
            "Lamina el apio: Corta en rodajas finas para que aporte frescura y textura.",
            "Monta la ensalada: En un bol grande mezcla las hojas verdes, uvas, apio y las lascas de queso curado.",
            "Aliña justo antes de servir con la vinagreta preparada."
        ],
        natiTip: "Para potenciar el sabor de las uvas, pruébalas ligeramente maceradas 10 minutos con un chorrito de vinagre de manzana y una pizca de sal. También puedes añadir unas nueces garrapiñadas para un toque crujiente inesperado.",
        variations: [
            "Cambia las uvas negras por uvas verdes para un toque más ácido.",
            "Usa queso feta o parmesano rallado en lugar del queso curado.",
            "Añade unas hojas de menta fresca picada para frescor extra."
        ],
        servings: "2 personas",
        href: "/recipes/ensalada-de-uvas-negras-queso-curado-y-apio",
        dataAiHint: "grape cheese salad",
        publishedAt: "2024-08-13"
    },
    {
        id: 'ensalada-de-lentejas-verdes',
        title: "Ensalada de Lentejas Verdes con Cebolla Morada, Ciruelas Secas y Hierbas Frescas",
        quote: "Porque la cocina casera es esa magia que convierte lo humilde en extraordinario. 🍽️ 🌿",
        description: "Esta ensalada combina la fuerza y textura de las lentejas verdes con el dulzor de las ciruelas secas y la frescura de hierbas aromáticas. La cebolla morada encurtida añade un toque ácido y crujiente que equilibra el conjunto. Todo aderezado con una vinagreta cítrica y mostaza que aporta personalidad y alegría.",
        image: "https://natirecetascaseras.wordpress.com/wp-content/uploads/2025/08/ensalada-de-lentejas-verdes-con-cebolla-morada-ciruelas-secas-y-hierbas-frescas-2.jpg",
        image2: "https://natirecetascaseras.wordpress.com/wp-content/uploads/2025/08/ensalada-de-lentejas-verdes-con-cebolla-morada-ciruelas-secas-y-hierbas-frescas-1.jpg",
        tags: ["Ensaladas", "Legumbres", "Vegano", "Fácil"],
        ingredients: [
            "150 g de lentejas verdes (pueden ser pardinas)",
            "1 cebolla morada mediana",
            "6 ciruelas pasas sin hueso, picadas",
            "1 puñado de perejil fresco picado",
            "1 puñado de menta fresca picado",
            "Hojas verdes (rúcula o canónigos) al gusto",
            "Para la vinagreta:",
            "1 cucharada de mostaza de Dijon o antigua",
            "2 cucharadas de vinagre de manzana o Jerez",
            "3 cucharadas de aceite de oliva virgen extra",
            "Sal y pimienta negra al gusto"
        ],
        steps: [
            "Cuece las lentejas: Lava y cuece las lentejas en agua con sal durante 20-25 minutos hasta que estén tiernas pero firmes. Escurre y deja enfriar.",
            "Prepara la cebolla encurtida: Corta la cebolla en juliana fina y déjala en un bol con vinagre, una pizca de azúcar y agua durante al menos 15 minutos para que pierda intensidad y gane frescura.",
            "Haz la vinagreta: Mezcla la mostaza, vinagre, sal y pimienta. Añade el aceite poco a poco, batiendo hasta emulsionar.",
            "Monta la ensalada: En un bol grande mezcla las lentejas, la cebolla escurrida, las ciruelas picadas, las hierbas frescas y las hojas verdes.",
            "Aliña justo antes de servir y mezcla bien para que todo quede impregnado."
        ],
        natiTip: "Si quieres acelerar el encurtido, calienta ligeramente el vinagre con la pizca de azúcar y vierte sobre la cebolla para que se ablande más rápido. Para un extra crujiente, añade unos granos de pimienta negra enteros al encurtido.",
        variations: [
            "Cambia las ciruelas por albaricoques secos o arándanos deshidratados.",
            "Añade queso feta o parmesano rallado para un toque cremoso y salado.",
            "Sustituye las lentejas por garbanzos cocidos para un sabor diferente."
        ],
        servings: "2 personas",
        href: "/recipes/ensalada-de-lentejas-verdes",
        dataAiHint: "lentil salad",
        publishedAt: "2024-08-14"
    },
    {
        id: 'ensalada-de-higos-asados-calabacin-crujiente-y-queso-de-cabra',
        title: "Ensalada de Higos Asados, Calabacín Crujiente y Queso de Cabra",
        quote: "Cuando los higos están en su punto, no hace falta hacer magia… solo dejarles brillar con lo justo. 🌞 💜",
        description: "Una ensalada que parece salida de un bodegón antiguo, pero con la chispa de Nati Recetas Caseras. Los higos se asan suavemente para soltar su dulzor, el calabacín se sirve crudo y crujiente, y el queso de cabra lo remata todo. El aliño cítrico con miel y comino lo une en una fiesta de contrastes y texturas.",
        image: "https://natirecetascaseras.wordpress.com/wp-content/uploads/2025/08/ensalada-de-higos-asados-calabacin-crujiente-y-queso-de-cabra-con-vinagreta-de-lima-y-miel-1.jpg",
        image2: "https://natirecetascaseras.wordpress.com/wp-content/uploads/2025/08/ensalada-de-higos-asados-calabacin-crujiente-y-queso-de-cabra-con-vinagreta-de-lima-y-miel.jpg",
        tags: ["Ensaladas", "Fruta", "Verano", "Fácil"],
        ingredients: [
            "6 higos maduros pero firmes",
            "1 calabacín pequeño",
            "80 g de queso de cabra en rulo o tipo crema",
            "Un puñado de nueces o almendras tostadas",
            "Hojas verdes: mezcla de rúcula y espinaca baby",
            "Aceite de oliva virgen extra",
            "Sal en escamas",
            "Para la vinagreta de Nati:",
            "Ralladura y zumo de 1 lima",
            "1 cucharadita de miel",
            "½ cucharadita de comino molido",
            "2 cucharadas de aceite de oliva virgen extra",
            "Sal y pimienta negra recién molida"
        ],
        steps: [
            "Asa los higos: Precalienta el horno a 180°C. Corta los higos por la mitad y colócalos en una bandeja con un chorrito de aceite y una pizca de sal. Asa durante 10-12 minutos hasta que estén jugosos pero no deshechos.",
            "Lamina el calabacín: Usa una mandolina o un pelador para sacar láminas finas del calabacín o bien córtalas en rodajas como más te guste. Si quieres, marínalas 5 minutos con un poco de sal y limón para ablandarlas levemente.",
            "Prepara la vinagreta: En un bol pequeño mezcla la miel, el comino, la ralladura y el zumo de lima. Añade el aceite de oliva, sal y pimienta. Emulsiona bien.",
            "Monta la ensalada: En una fuente grande, coloca las hojas verdes, reparte el calabacín, los higos tibios, el queso de cabra en trozos y las nueces.",
            "Aliña generosamente justo antes de servir y termina con un chorrito de aceite en crudo y sal en escamas."
        ],
        natiTip: "Si quieres llevar esta ensalada a otro nivel, gratina los higos con un poco de miel y tomillo fresco durante los últimos 2 minutos de horneado. Y si usas queso de cabra cremoso, ponlo en cucharaditas aquí y allá como si fuera ricotta… queda de escándalo.",
        variations: [
            "Cambia el queso de cabra por burrata o mozzarella si prefieres algo más suave.",
            "Añade unas uvas negras partidas o granada si quieres un toque fresco y jugoso.",
            "Para un puntito más salado, prueba con virutas de jamón ibérico crujiente."
        ],
        servings: "2-4 personas",
        href: "/recipes/ensalada-de-higos-asados-calabacin-crujiente-y-queso-de-cabra",
        dataAiHint: "fig salad goat cheese",
        publishedAt: "2024-08-15"
    },
    {
        id: 'melocotones-a-la-plancha-apio-y-burrata',
        title: "Melocotones a la Plancha, Apio y Burrata",
        quote: "Hay frutas que nacen para el postre… hasta que alguien como tú se las lleva al lado salvaje.” 🔥",
        description: "Una ensalada que grita verano en retirada y otoño en puertas. El melocotón dorado a la plancha se mezcla con apio crudo y crujiente, burrata cremosa que se desparrama con gusto, y un aceite verde de albahaca que lo eleva todo. Y sí, la sal negra no es postureo, es puro contraste.",
        image: "https://natirecetascaseras.wordpress.com/wp-content/uploads/2025/08/melocotones-a-la-plancha-apio-y-burrata-con-aceite-de-albahaca-y-sal-negra-1.jpg",
        image2: "https://natirecetascaseras.wordpress.com/wp-content/uploads/2025/08/melocotones-a-la-plancha-apio-y-burrata-con-aceite-de-albahaca-y-sal-negra.jpg",
        tags: ["Ensaladas", "Fruta", "Verano", "Fácil"],
        ingredients: [
            "2 melocotones maduros pero firmes",
            "1 bola de burrata fresca (125 g aprox.)",
            "2 ramas de apio fresco, en rodajas finas",
            "Un puñado de hojas verdes (canónigos o rúcula)",
            "Sal negra en escamas (o sal marina si no tienes)",
            "Pimienta negra molida",
            "10 hojas grandes de albahaca fresca (para el aceite)",
            "3 cucharadas de aceite de oliva virgen extra (para el aceite)",
            "1 pizca de sal (para el aceite)"
        ],
        steps: [
            "Prepara el aceite de albahaca: Tritura las hojas de albahaca con el aceite de oliva y una pizca de sal hasta obtener una mezcla verde y aromática. Reserva.",
            "Dora los melocotones: Lava y corta los melocotones en gajos gruesos. Márcalos en una sartén grill (o plancha) muy caliente con un poco de aceite, 2-3 minutos por lado hasta que queden dorados y con marcas.",
            "Lamina el apio: Corta el apio bien fino y, si quieres, déjalo en agua con hielo unos minutos para que esté más crujiente.",
            "Monta la ensalada: Coloca una base de hojas verdes, reparte el apio, los melocotones templados y la burrata abierta en el centro.",
            "Aliña y remata: Riega con el aceite de albahaca, añade sal negra en escamas y pimienta al gusto."
        ],
        natiTip: "Si quieres adelantar el aceite de albahaca, haz el doble y guárdalo en un tarrito de cristal con tapa: aguanta bien 3-4 días y va de lujo sobre tomates, pasta fría o incluso pescado a la plancha.",
        variations: [
            "Sustituye la burrata por ricotta fresca o queso de cabra suave.",
            "Añade avellanas tostadas para darle un toque crunchy.",
            "Si no tienes grill, puedes marcar los melocotones en una sartén antiadherente o incluso asarlos al horno brevemente."
        ],
        prepTime: "15 min",
        difficulty: "Fácil",
        servings: "2 personas",
        href: "/recipes/melocotones-a-la-plancha-apio-y-burrata",
        dataAiHint: "grilled peach burrata salad",
        publishedAt: "2024-08-16",
    },
    {
        id: 'mini-cheesecakes-de-yogur',
        title: 'Mini Cheesecakes de Yogur con Coulis de Frutos Rojos y Menta',
        quote: '“Pequeños bocados ácidos y dulces que hacen bailar la lengua” 🍓',
        description: 'Pequeños bocados que combinan la suavidad del queso crema y yogur con la explosión frutal de un coulis de frutos rojos. Cada cápsula es un momento de placer, con base crujiente, menta fresca y un toque canalla que te hace querer repetir sin culpa. Perfectos para brunchs, fiestas o simplemente darte un capricho casero con estilo.',
        image: 'https://natirecetascaseras.wordpress.com/wp-content/uploads/2025/08/mini-cheesecakes-de-yogur-con-coulis-de-frutos-rojos-y-menta-1.jpg',
        image2: 'https://natirecetascaseras.wordpress.com/wp-content/uploads/2025/08/mini-cheesecakes-de-yogur-con-coulis-de-frutos-rojos-y-menta.jpg',
        tags: ['Postres', 'Tartas', 'Fácil', 'Yogur'],
        ingredients: [
            '140 g de galletas (tipo Digestive o María)',
            '50 g de mantequilla derretida',
            '300 g de queso crema',
            '140 g de azúcar',
            '2 huevos grandes',
            '1 cucharadita de vainilla',
            '2 cucharadas de maicena',
            '1 yogur natural',
            'Coulis de frutos rojos (fresas, frambuesas, arándanos)',
            'Hojas de menta fresca'
        ],
        steps: [
            'Tritura las galletas y mezcla con mantequilla derretida. Coloca la mezcla en cápsulas de magdalena y presiona con una cuchara para formar la base.',
            'Mezcla queso crema, azúcar, huevos, vainilla, maicena y yogur hasta obtener una mezcla homogénea.',
            'Rellena las cápsulas hasta casi el borde con la crema.',
            'Hornea a 160°C durante 20-25 minutos hasta que los bordes estén firmes y el centro ligeramente tembloroso.',
            'Deja enfriar a temperatura ambiente y luego refrigera al menos 2 horas.',
            'Antes de servir, añade un poco de coulis de frutos rojos y una hoja de menta fresca encima de cada cheesecake.'
        ],
        natiTip: 'Para un coulis más brillante, calienta los frutos rojos con un poco de azúcar y licúa hasta obtener un puré liso. Añade unas gotas de limón para realzar el color y la acidez.',
        variations: [
            'Cambia la base de galleta por galletas de chocolate para un sabor más intenso.',
            'Sustituye el coulis por mermelada de arándanos o frutas tropicales.',
            'Añade ralladura de naranja o limón a la crema para un toque cítrico.'
        ],
        accompanimentSuggestions: [
            { text: 'Perfectas con un café suave, té verde o infusión de frutos rojos.', href: '#' },
            { text: 'Ideales para bandejas de postres en cumpleaños o brunchs.', href: '#' }
        ],
        prepTime: '40 min + 2h frío',
        difficulty: 'Fácil',
        servings: '12-14 mini cheesecakes',
        href: '/recipes/mini-cheesecakes-de-yogur',
        dataAiHint: 'mini yogurt cheesecakes',
        publishedAt: '2024-08-22'
    },
    {
        id: 'tacos-de-carnitas-caseros',
        title: "Tacos de Carnitas Caseros",
        quote: "Porque un taco bien hecho es como un abrazo envuelto en tortilla 🌿",
        description: "Crujientes por fuera, jugosas por dentro y llenas de sabor. Estas carnitas caseras te harán querer repetir hasta que la tortilla diga basta. Ideal para una comida en familia o una cena de amigos.",
        image: "https://natirecetascaseras.wordpress.com/wp-content/uploads/2025/08/tacos-de-carnitas-caseros-2.jpg",
        image2: "https://natirecetascaseras.wordpress.com/wp-content/uploads/2025/08/tacos-de-carnitas-caseros.jpg",
        tags: ["Mexicana", "Cerdo", "Comidas", "Cenas"],
        ingredients: [
            "1 kg de carne de cerdo (mezcla de lomo y panceta, para que nadie llore de hambre)",
            "1 naranja (su jugo y la cáscara, que la piel también quiere fiesta)",
            "3 dientes de ajo",
            "1 cebolla blanca grande",
            "1 hoja de laurel",
            "1 ramita de tomillo fresco",
            "1 cucharadita de comino molido",
            "1 cucharadita de orégano seco",
            "Sal y pimienta al gusto",
            "100 ml de cerveza o agua (opcional, para no dejar la carne sedienta)",
            "Aceite de oliva o manteca de cerdo",
            "Tortillas de maíz o harina",
            "Cilantro fresco, cebolla picada, limón y salsa al gusto para acompañar"
        ],
        steps: [
            "Corta la carne en trozos medianos (3-4 cm). Sazona con sal, pimienta, comino y orégano. Piensa: “Si la carne pudiera hablar… ¡ya estaría pidiendo fiesta!”",
            "En una olla grande, calienta aceite o manteca. Dora la carne hasta que se vea dorada y diga “¡Hola mundo!”.",
            "Añade cebolla, ajo, laurel, tomillo y la cáscara de naranja. Vierte el jugo de naranja y un chorrito de cerveza o agua. Sí, un pequeño spa cítrico para la carne.",
            "Cocina a fuego medio-bajo 1 hora y media, tapado, removiendo de vez en cuando. La carne debe quedar tierna como abrazos de oso.",
            "Sube el fuego unos minutos sin tapar para que se dore un poquito. Momento drama culinario: crujiente afuera, jugosa adentro. ¡Aplausos por favor!",
            "Calienta tortillas, coloca la carne, agrega cilantro, cebolla y limón. Saca tu mejor pose de taco lover."
        ],
        natiTip: "Marina la carne un par de horas con jugo de naranja, ajo y especias. Más sabor, más amor y menos excusas para comer directo del bol (aunque nadie juzga).",
        variations: [
            "Tomillo → hierbabuena para frescura.",
            "Añade chipotle para un puntito travieso y ahumado.",
            "Cerveza → sidra para un toque frutal sofisticado."
        ],
        accompanimentSuggestions: [
            { text: "Frijoles refritos o guacamole", href: "#" },
            { text: "Arroz mexicano con maíz y cilantro", href: "#" },
            { text: "Salsa verde o roja al gusto", href: "#" }
        ],
        prepTime: "2h",
        difficulty: "Media",
        servings: "4 personas",
        href: "/recipes/tacos-de-carnitas-caseros",
        dataAiHint: "pork carnitas tacos",
        publishedAt: "2024-07-30",
    },
    {
        id: 'como-hacer-pimientos-encurtidos-tricolor',
        title: "Cómo Hacer Pimientos Encurtidos Tricolor",
        description: "¿Buscas una manera vibrante y deliciosa de conservar pimientos y añadir un toque agridulce a tus platos? Esta receta de pimientos encurtidos tricolor combina la dulzura de los pimientos rojos, amarillos y verdes con una salmuera llena de sabor. Perfectos como aperitivo, guarnición, o para añadir a ensaladas y sándwiches, estos pimientos encurtidos son una explosión de color y sabor en cada bocado.",
        image: "https://natirecetascaseras.wordpress.com/wp-content/uploads/2025/05/gemini_generated_image_n0mjfin0mjfin0mj.jpeg",
        image2: "https://natirecetascaseras.wordpress.com/wp-content/uploads/2025/05/gemini_generated_image_qh4sd5qh4sd5qh4s-1.jpeg",
        tags: ["Conservas", "Aperitivos", "Vegano", "Pimientos"],
        ingredients: [
            "2 pimientos rojos, sin semillas y cortados en tiras",
            "2 pimientos amarillos, sin semillas y cortados en tiras",
            "2 pimientos verdes, sin semillas y cortados en tiras",
            "1 cebolla morada pequeña, cortada en juliana fina",
            "4 dientes de ajo, pelados y laminados",
            "1 taza de vinagre de vino blanco",
            "1 taza de agua",
            "1/2 taza de azúcar blanca",
            "2 cucharadas de sal gruesa",
            "1 cucharadita de semillas de mostaza",
            "1 cucharadita de granos de pimienta negra",
            "2 hojas de laurel",
            "Opcional: unas ramitas de tomillo fresco, unas hojuelas de chile rojo para un toque picante"
        ],
        steps: [
            "Prepara los vegetales: Lava bien los pimientos, retira las semillas y córtalos en tiras. Pela y corta la cebolla morada en juliana fina. Pela y lamina los dientes de ajo.",
            "Esteriliza los frascos: Mientras preparas los vegetales, esteriliza los frascos de vidrio con tapa hermética donde vas a guardar el encurtido. Puedes hacerlo hirviéndolos en agua durante 10-15 minutos o calentándolos en el horno a 120°C (250°F) durante 20 minutos. Asegúrate de que las tapas también estén esterilizadas.",
            "Hierve la salmuera: En una olla mediana, combina el vinagre, el agua, el azúcar y la sal. Lleva a ebullición a fuego medio, removiendo para que el azúcar y la sal se disuelvan por completo.",
            "Añade las especias: Una vez que la salmuera esté hirviendo, añade las semillas de mostaza, los granos de pimienta negra y las hojas de laurel. Cocina a fuego lento durante unos 5 minutos para que las especias liberen su aroma.",
            "Introduce los vegetales en los frascos: Coloca las tiras de pimiento y la cebolla morada y el ajo dentro de los frascos esterilizados. Si usas tomillo o hojuelas de chile, añádelos también. Presiona suavemente para que queden bien compactos, pero sin aplastarlos.",
            "Vierte la salmuera caliente: Con cuidado, vierte la salmuera caliente sobre los vegetales en los frascos, asegurándote de que queden completamente cubiertos. Deja aproximadamente 1 cm de espacio libre en la parte superior del frasco.",
            "Sella los frascos: Limpia el borde de los frascos con un paño limpio y coloca las tapas esterilizadas. Cierra los frascos herméticamente.",
            "Enfría y guarda: Deja que los frascos se enfríen a temperatura ambiente y luego guárdalos en el refrigerador."
        ],
        natiTip: "Para un sabor más intenso, deja reposar los pimientos en el refrigerador durante al menos 24 horas antes de consumirlos. ¡La paciencia tiene su recompensa!",
        prepTime: "30 min",
        difficulty: "Fácil",
        servings: "1 frasco",
        href: "/recipes/como-hacer-pimientos-encurtidos-tricolor",
        dataAiHint: "pickled peppers",
        publishedAt: "2024-07-29",
        videoUrl: "https://youtu.be/cZraI61Ekqk?si=xfGiQU6396oUxjoy"
    },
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
        publishedAt: '2024-07-01',
        videoUrl: 'https://www.youtube.com/watch?v=sB2-I6c31x4'
    },
    {
        id: 'melomisu',
        title: "Melomisú™: Tiramisú de melocotón",
        description: "El clásico italiano con un giro veraniego. Fresquito, individual y con un flow que te conquistará.",
        image: "https://natirecetascaseras.wordpress.com/wp-content/uploads/2025/06/tiramisu-de-melocoton-con-almibar-un-giro-refrescante-2.jpeg",
        image2: "https://natirecetascaseras.wordpress.com/wp-content/uploads/2025/06/gemini_generated_image_9bikx89bikx89bik.jpeg",
        tags: ["Postres", "La familia misú", "Fruta", "Verano", "Fácil"],
        ingredients: [
            "250 g de queso mascarpone",
            "50 g de azúcar (puedes ajustar al gusto)",
            "200 ml de zumo de melocotón (o almíbar ligero)",
            "50 ml de licor Amaretto (opcional)",
            "1 paquete de bizcochos de soletilla",
            "2 melocotones maduros (o en almíbar)",
            "1 cucharada de zumo de limón",
            "Azúcar glas o cacao en polvo para decorar",
            "Menta fresca para decorar (opcional)"
        ],
        steps: [
            "Prepara los melocotones: Pela y corta los melocotones en dados. Mézclalos con zumo de limón y una cucharada de azúcar. Deja macerar 15 minutos.",
            "Prepara la crema: Bate el mascarpone con 50g de azúcar hasta que quede una crema suave.",
            "Prepara el líquido: Mezcla el zumo de melocotón con el Amaretto (si lo usas).",
            "Monta los vasitos: Moja los bizcochos en el zumo y pon una capa en el fondo. Cubre con crema de mascarpone. Añade una capa de melocotones.",
            "Repite las capas: bizcochos, crema y melocotones.",
            "Refrigera: Tapa y enfría al menos 4 horas en la nevera.",
            "Decora y sirve: Antes de servir, espolvorea con azúcar glas o cacao y decora con menta."
        ],
        prepTime: "25 min + 4h de frío",
        difficulty: "Fácil",
        servings: "4-6 vasitos",
        href: "/recipes/melomisu",
        dataAiHint: "peach tiramisu",
        publishedAt: '2024-07-28',
        videoUrl: "https://youtu.be/8rbw6KwMzZ8"
    },
    {
        id: 'ensalada-cesar-con-pollo-crujiente',
        title: 'Ensalada César con Pollo',
        quote: "Si algo funciona, no lo toques… solo ponle un pollo jugoso y un buen parmesano.",
        description: 'Hay recetas que no pasan de moda, y esta es una de ellas. La ensalada César con pollo, hecha en casa con picatostes de verdad, una salsa cremosa con chispa y un pollo bien jugoso, es de esas que salvan cenas, comidas familiares o el tupper del trabajo. Una receta sencilla, sin complicaciones, que demuestra que lo de siempre sigue funcionando… y bien.',
        image: 'https://natirecetascaseras.wordpress.com/wp-content/uploads/2025/06/ensalada-cesar-con-pollo-la-reina-de-las-ensaladas-con-su-corona-de-crujientes-1.jpg',
        image2: 'https://natirecetascaseras.wordpress.com/wp-content/uploads/2025/06/ensalada-cesar-con-pollo-la-reina-de-las-ensaladas-con-su-corona-de-crujientes.jpg',
        tags: ['Ensaladas', 'Pollo', 'Comidas', 'Cenas', 'Fácil'],
        ingredients: [
            '1 pechuga de pollo grande, cocida y desmenuzada o en tiras',
            '1 corazón de lechuga romana, lavada y troceada',
            '2 rebanadas de pan de molde (para hacer picatostes caseros)',
            '1/4 taza de queso parmesano rallado',
            '2 cucharadas de aceite de oliva',
            '1 diente de ajo, picado fino',
            '1/2 taza de mayonesa',
            '2 cucharadas de zumo de limón',
            '1 cucharadita de mostaza de Dijon',
            '1 cucharadita de salsa Perrins (Worcestershire)',
            '1 filete de anchoa en aceite, muy picado (opcional)',
            'Pimienta negra al gusto',
        ],
        steps: [
            'Corta el pan de molde en cuadraditos. En una sartén con 1 cucharada de aceite, sofríe el ajo y dora los cubitos hasta que queden crujientes. Reserva.',
            'En un bol, mezcla la mayonesa, el zumo de limón, la mostaza, la Perrins, la anchoa (si quieres) y pimienta negra. Añade 1 cucharada de aceite y mezcla hasta que quede cremoso.',
            'En un bol grande, coloca la lechuga troceada y añade el pollo desmenuzado.',
            'Incorpora los picatostes y el parmesano.',
            'Añade la salsa César por encima y mezcla con suavidad hasta que todo quede impregnado.',
            'Termina con un poco más de pimienta negra recién molida y, si te gusta, un chorrito de limón.',
        ],
        natiTip: "Si quieres el pollo jugoso, cocínalo en agua con sal, un diente de ajo y una hoja de laurel, o a la plancha con sal y unas gotas de limón. Así queda con más sabor y no seco.",
        prepTime: '20 min',
        difficulty: 'Fácil',
        servings: '2 personas',
        href: '/recipes/ensalada-cesar-con-pollo-crujiente',
        dataAiHint: "caesar salad",
        publishedAt: '2024-07-25',
    },
    {
        id: 'tosta-de-pollo-a-limon',
        title: 'Tosta de pollo a limón con aglio e limonesina salvaje y rúcula rebelde',
        quote: "La tosta que te salva la cena con sabor, garra y un puntito ácido que despierta.",
        description: 'Hoy te traigo una tosta de pollo a limón con aglio e limonesina salvaje y rúcula rebelde, una receta tan fácil que hasta tu vecino que no sabe freír un huevo puede hacerse una. No me hagas un drama, que esta receta viene a salvarte la cena sin complicaciones ni historias.',
        image: 'https://natirecetascaseras.wordpress.com/wp-content/uploads/2025/08/tosta-de-pollo-a-limon-con-aglio-e-limonesina-salvaje-y-rucula-rebelde.jpg',
        image2: 'https://natirecetascaseras.wordpress.com/wp-content/uploads/2025/08/tosta-de-pollo-a-limon-con-aglio-e-limonesina-salvaje-y-rucula-rebelde-1.jpg',
        tags: ['Pollo', 'Tosta', 'Cenas', 'Fácil'],
        ingredients: [
            'Pechuga de pollo, la heroína de esta tosta, jugosa y sin complicaciones, lista para darle sabor sin hacer drama.',
            'Pan de barra del panadero de confianza (y porfa, que no sea ese que venden en la gasolinera, que eso no es pan, es un drama con miga).',
            'Una lima fresca (la chispa que le pone alegría, esa que te hace pensar en verano y en hacerte un buen gin-tonic, pero hoy no toca).',
            'Ajo, con garra, pero sin que te haga llorar como si estuvieras en una peli dramática.',
            'Mayonesa para el alioli con aglio e limonesina salvaje, que es lo que le da el toque ácido y potente que levanta hasta muertos.',
            'Rúcula rebelde, para ese puntito verde y picante que no puede faltar.'
        ],
        steps: [
            'Corta la pechuga de pollo en tiras gruesas, que se note que no estás haciendo un puzzle. Que se vea bien jugosa y lista para mandar sabor.',
            'Corta el pan en rebanadas que aguanten el peso del pollo y el alioli sin que se te venga abajo la tosta (que luego no queremos drama en la mesa). Dale un golpe en la sartén o tostadora hasta que crujan y suenen a gloria.',
            'Prepara tu “aglio e limonesina salvaje”: machaca el ajo bien, mezcla con mayonesa y añade zumo de lima fresca, salpimienta al gusto. Ojo, que no es alioli ñoño, es alioli con garra y frescura.',
            'Unta ese alioli sin miedo sobre el pan tostado. Que sea generoso, que la vida es corta para racionar alioli.',
            'Pon las tiras de pollo encima, sin timidez ni miramientos.',
            'Corona con la rúcula rebelde para el toque picante y fresco que te despierta.',
            'Si te apetece, dale un chorrito de aceite de oliva virgen extra y pimienta negra recién molida para rematar la faena.'
        ],
        natiTip: "El secreto de este alioli “aglio e limonesina salvaje” está en usar ajo machacado a mano, no triturado a lo loco, y ese chute de lima fresca que le da un ácido limpio y potente, perfecto para que te levante el ánimo y te haga querer repetir.",
        variations: [
            'Si quieres más frescura, añade unas hojas de menta fresca junto con la rúcula.',
            'Para un toque crujiente, pon unas almendras laminadas tostadas por encima.',
            'Cambia la pechuga por pollo asado que tengas de restos para un sabor más casero y jugoso.',
            'Si te gusta el picante, un poco de chile en polvo o unas gotas de tabasco en el alioli le dan un puntazo rebelde.'
        ],
        prepTime: '15 min',
        difficulty: 'Muy fácil',
        servings: '2 personas',
        href: '/recipes/tosta-de-pollo-a-limon',
        dataAiHint: "chicken toast",
        publishedAt: '2024-07-22'
    },
    {
        id: "mexamisu-tiramisu-mexicano",
        title: "Mexamisú™: tiramisú mexicano con café de olla, canela, chile y tequila 🌶️",
        quote: "Es cremoso, es cañero… y sí, es by Nati™, no de Pinterest.",
        description: "Este no es un tiramisú. Es un despertador con ritmo de mariachi y crema de mascarpone. El Mexamisú™ combina café de olla con canela, cacao amargo, un toque de chile suave y un golpecito de tequila o mezcal que te hace decir “¡ay papá!”. Es dulce, picante, suave, intenso, y tan sabrosón que te hace bailar sin playlist.",
        image: "https://natirecetascaseras.wordpress.com/wp-content/uploads/2025/06/mexamisue284a2-tiramisu-mexicano-con-cafe-de-olla-canela-chile-y-tequila.png",
        image2: "https://natirecetascaseras.wordpress.com/wp-content/uploads/2025/06/mexamisue284a2-tiramisu-mexicano-con-cafe-de-olla-canela-chile-y-tequila.jpg",
        tags: ["Postres", "La familia misú", "Mexicana"],
        ingredients: [
            "Para el café de olla picantón: 250 ml de agua, 2 cucharadas de café molido, 1 rama de canela, 1 clavo de olor, 1 tira de piel de naranja (opcional), 1 cucharadita de azúcar moreno, 1 pizca de chile en polvo suave (ají, chipotle en polvo o guajillo), 30 ml de tequila o mezcal (opcional, pero recomendado)",
            "Para la crema: 250 g de mascarpone (o queso crema), 200 ml de nata para montar (bien fría), 2 cucharadas de azúcar glas, 1 cucharadita de cacao puro en polvo, 1 chorrito de vainilla líquida",
            "Para el montaje: 1 paquete de bizcochos de soletilla o savoiardi, Cacao en polvo para espolvorear, Chile en polvo suave (para decorar opcional)"
        ],
        steps: [
            "Haz el café de olla: Hierve el agua con la canela, clavo, piel de naranja y azúcar. Cuando rompa hervor, apaga y añade el café molido. Reposa 5 min, cuela, añade el chile y el tequila o mezcal. Deja enfriar.",
            "Prepara la crema: Monta la nata con el azúcar glas. Añade el mascarpone, la vainilla y el cacao en polvo. Mezcla con espátula hasta que quede suave y aireado.",
            "Moja los bizcochos: Pásalos rápidamente por el café especiado (sin empapar demasiado). Coloca una capa de bizcochos en vasitos o fuente.",
            "Monta las capas: Encima de los bizcochos, pon una capa de crema. Repite si haces doble capa. Termina con crema.",
            "Enfría mínimo 4 horas. Mejor si es de un día para otro.",
            "Decora antes de servir: Espolvorea cacao por encima y, si te atreves, una pizquita de chile en polvo para el efecto ¡fuego sabroso!."
        ],
        natiTip: "¿El truco del sabor? Tuesta una pizca de chile con la canela antes de añadir el agua al café. Ese aroma… uff. Cocina tu cocina. Y si vas a usar mezcal, que sea uno ahumadito, le da un sabor que ni la abuela se atrevería a imitar.",
        variations: [
            "Sin alcohol: simplemente omite el tequila/mezcal.",
            "Vegano: usa nata vegetal, queso crema vegano y galletas sin huevo.",
            "Picante nivel “Valiente”: añade unas gotitas de tabasco de chipotle en la crema (sí, de verdad)."
        ],
        accompanimentSuggestions: [
            { text: "Un chupito de mezcal con naranja y sal de gusano", href: "#" },
            { text: "Café negro o chocolate especiado", href: "#" }
        ],
        prepTime: "25 min + 4h frío",
        difficulty: "Fácil",
        servings: "4 vasitos",
        href: "/recipes/mexamisu-tiramisu-mexicano",
        dataAiHint: "mexican tiramisu",
        publishedAt: "2025-07-06"
    }
];

    



