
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
        id: 'arroz-con-leche-cremoso-canalla',
        title: "Arroz con Leche Cremoso al Toque Canalla",
        quote: "El arroz con leche de toda la vida… pero con mi truco secreto para que no sea el típico pegote aburrido 😏🍃. Cremoso, aromático y con un giro que hará que tus haters digan ‘¡vaya invento!’",
        description: "La versión más cremosa y atrevida del clásico arroz con leche: con canela, un toque cítrico que nadie espera 🍊, y toda la magia casera de Nati 😏🍃. Prepárate para sorprender a tus comensales y a los haters.",
        image: "https://natirecetascaseras.wordpress.com/wp-content/uploads/2025/09/arroz-con-leche-cremoso-al-toque-canalla-2.png",
        image2: "https://natirecetascaseras.wordpress.com/wp-content/uploads/2025/09/arroz-con-leche-cremoso-al-toque-canalla-2.png",
        tags: ["Postres", "Fácil"],
        ingredients: [
            "200 g de arroz redondo",
            "1 litro de leche entera",
            "200 ml de nata líquida",
            "150 g de azúcar",
            "1 rama de canela",
            "Cáscara de 1 limón",
            "50 g de mantequilla",
            "1 cucharadita de ralladura de naranja"
        ],
        steps: [
            "Lava el arroz con agua fría hasta que el agua salga clara. Escurre.",
            "Calienta la leche con la nata, la rama de canela y la cáscara de limón.",
            "Cuando empiece a hervir, añade el arroz y baja el fuego. Cocina a fuego lento, removiendo cada tanto unos 25–30 minutos.",
            "Añade el azúcar y la mantequilla, mezcla bien.",
            "Retira la canela y la piel de limón.",
            "Incorpora la cucharadita de ralladura de naranja y mezcla suavemente.",
            "Deja reposar un poco antes de servir; se espesará ligeramente."
        ],
        natiTip: "Remueve con movimientos envolventes y suaves, nunca agresivos; así el arroz suelta almidón lentamente y queda ultra cremoso sin pegarse al fondo.",
        href: "/recipes/arroz-con-leche-cremoso-canalla",
        dataAiHint: "creamy rice pudding",
        publishedAt: "2025-09-01"
    },
    {
        id: 'ensalada-campera-gambas-pulpo',
        title: "Ensalada Campera con Gambas y Pulpo",
        quote: "Un clásico del verano que se atreve con el mar: fresco, colorido y con un toque rebelde.",
        description: "Esta ensalada campera combina la tradición con un toque creativo: patatas, pimientos, huevo, cebolla y tomate se mezclan con gambas y pulpo para un plato fresco, lleno de sabor y texturas diferentes. Ideal como plato principal o para compartir en cualquier comida veraniega. Fácil de preparar y vistosa, perfecta para tu mesa.",
        image: "https://natirecetascaseras.wordpress.com/wp-content/uploads/2025/08/ensalada-campera-con-gambas-y-pulpo-1.jpg",
        image2: "https://natirecetascaseras.wordpress.com/wp-content/uploads/2025/08/ensalada-campera-con-gambas-y-pulpo.jpg",
        tags: ["Ensaladas", "Pescados", "Comidas", "Verano"],
        ingredients: [
            "500 g de patatas",
            "200 g de gambas peladas",
            "200 g de pulpo cocido",
            "2 huevos cocidos",
            "1 pimiento rojo",
            "1 pimiento verde",
            "1 cebolla pequeña",
            "2 tomates maduros",
            "Aceitunas negras al gusto",
            "50 ml de aceite de oliva virgen extra",
            "1 cdta de sal",
            "1 cdta de vinagre de manzana o de vino",
            "Pimienta negra al gusto",
            "Perejil fresco picado"
        ],
        steps: [
            "Hierve las patatas con piel hasta que estén tiernas, deja enfriar, pela y corta en cubos.",
            "Cuece los huevos hasta que estén duros, enfría, pela y corta en cuartos.",
            "Saltea las gambas con un hilo de aceite hasta que se tornen rosadas y reserva.",
            "Si el pulpo no está cocido, cuece y corta en rodajas finas.",
            "Lava y corta los pimientos en tiras o dados.",
            "Pica la cebolla finamente.",
            "Corta los tomates en cubos, retirando parte del líquido si lo deseas.",
            "En un bol grande, combina patatas, huevos, pimientos, cebolla, tomates, gambas, pulpo y aceitunas.",
            "Añade aceite de oliva, vinagre, sal y pimienta. Mezcla suavemente para no romper los ingredientes.",
            "Espolvorea perejil fresco picado antes de servir."
        ],
        natiTip: "Si quieres un sabor más intenso, puedes marinar las gambas unos 10 min con un poco de ajo picado y limón antes de incorporarlas a la ensalada.",
        variations: [
            "Sustituye las gambas por langostinos o mejillones cocidos.",
            "Añade aguacate o maíz dulce para un toque extra de color.",
            "Usa pulpo a la gallega para un sabor más profundo."
        ],
        accompanimentSuggestions: [
            { text: "Pan tostado o baguette crujiente.", href: "#" },
            { text: "Un vino blanco fresco o cerveza ligera.", href: "#" }
        ],
        servings: "4 personas",
        href: "/recipes/ensalada-campera-gambas-pulpo",
        dataAiHint: "potato salad shrimp",
        publishedAt: "2025-08-26"
    },
    {
        id: 'ensalada-remolacha-apio-ciruelas',
        title: "Ensalada de Remolacha Asada, Apio Crujiente y Ciruelas",
        quote: "Las ensaladas de verdad no se hacen con prisas ni con miedo a mancharse las manos. Se hacen con ingredientes valientes y cucharadas de recuerdos.",
        description: "Una ensalada otoñal pero fresquita, con contraste de texturas, dulzor natural y un aliño que se merece aplausos. Las remolachas asadas se funden con el crujiente del apio y la jugosidad de unas ciruelas en su punto. Ideal para cerrar el verano y abrir septiembre con ganas de comer bien.",
        image: "https://natirecetascaseras.wordpress.com/wp-content/uploads/2025/08/ensalada-de-remolacha-asada-apio-crujiente-y-ciruelas-con-vinagreta-de-mostaza-y-miel-de-tomillo.jpg",
        image2: "https://natirecetascaseras.wordpress.com/wp-content/uploads/2025/08/ensalada-de-remolacha-asada-apio-crujiente-y-ciruelas-con-vinagreta-de-mostaza-y-miel-de-tomillo-1.jpg",
        tags: ["Ensaladas", "Verduras", "Otoño"],
        ingredients: [
            "2 remolachas medianas (mejor si son frescas, no cocidas de bote)",
            "2 ramas de apio, en rodajas finas",
            "4 ciruelas moradas (también sirve melocotón o uvas)",
            "40 g de queso feta desmenuzado o un queso curado suave",
            "Un puñado de nueces tostadas",
            "Hojas verdes al gusto (rúcula, canónigos, espinaca baby…)",
            "Para la vinagreta: 1 cdta de mostaza antigua, 1 cda de miel infusionada con tomillo, 2 cdas de vinagre de manzana, 3 cdas de aceite de oliva, Sal y pimienta"
        ],
        steps: [
            "Envuelve las remolachas en papel de aluminio y ásalas enteras a 190°C durante 45-50 minutos, o hasta que estén tiernas. Deja enfriar, pélalas y córtalas en gajos.",
            "Lava las ciruelas y córtalas en gajos. Corta el apio en rodajas finas.",
            "En un bol pequeño, mezcla la mostaza, la miel, el vinagre, la sal y la pimienta. Emulsiona con el aceite de oliva.",
            "En una fuente, coloca una cama de hojas verdes. Encima distribuye la remolacha, las ciruelas, el apio, el queso y las nueces.",
            "Aliña al momento de servir."
        ],
        natiTip: "Si haces la ensalada con antelación, guarda todo por separado y monta justo antes de servir. Ah, y si no tienes miel de tomillo casera… infusiona una cucharada de miel normal con una ramita de tomillo seco durante 10 minutos a fuego bajo, ¡y voilà!",
        servings: "2-4 personas",
        href: "/recipes/ensalada-remolacha-apio-ciruelas",
        dataAiHint: "beetroot celery salad",
        publishedAt: "2025-08-25"
    },
    {
        id: 'ensalada-higos-calabacin-queso-cabra',
        title: "Ensalada de Higos Asados, Calabacín Crujiente y Queso de Cabra",
        quote: "Cuando los higos están en su punto, no hace falta hacer magia… solo dejarles brillar con lo justo.",
        description: "Una ensalada que parece salida de un bodegón antiguo. Los higos se asan para soltar su dulzor, el calabacín se sirve crudo y crujiente, y el queso de cabra lo remata todo. El aliño cítrico con miel y comino lo une en una fiesta de contrastes.",
        image: "https://natirecetascaseras.wordpress.com/wp-content/uploads/2025/08/ensalada-de-higos-asados-calabacin-crujiente-y-queso-de-cabra-con-vinagreta-de-lima-y-miel-1.jpg",
        image2: "https://natirecetascaseras.wordpress.com/wp-content/uploads/2025/08/ensalada-de-higos-asados-calabacin-crujiente-y-queso-de-cabra-con-vinagreta-de-lima-y-miel.jpg",
        tags: ["Ensaladas", "Verduras", "Otoño", "Fácil"],
        ingredients: [
            "6 higos maduros pero firmes",
            "1 calabacín pequeño",
            "80 g de queso de cabra en rulo",
            "Un puñado de nueces o almendras tostadas",
            "Hojas verdes: mezcla de rúcula y espinaca baby",
            "Aceite de oliva virgen extra",
            "Sal en escamas",
            "Para la vinagreta: Ralladura y zumo de 1 lima, 1 cdta de miel, ½ cdta de comino molido, 2 cdas de aceite de oliva, Sal y pimienta"
        ],
        steps: [
            "Precalienta el horno a 180°C. Corta los higos por la mitad, ponlos en una bandeja con aceite y sal, y asa 10-12 minutos.",
            "Usa una mandolina o pelador para sacar láminas finas del calabacín.",
            "Prepara la vinagreta mezclando todos sus ingredientes hasta emulsionar.",
            "En una fuente, coloca las hojas verdes, el calabacín, los higos tibios, el queso de cabra en trozos y las nueces.",
            "Aliña generosamente justo antes de servir."
        ],
        natiTip: "Si quieres llevar esta ensalada a otro nivel, gratina los higos con un poco de miel y tomillo fresco durante los últimos 2 minutos de horneado.",
        variations: [
            "Cambia el queso de cabra por burrata o mozzarella.",
            "Añade unas uvas negras partidas o granada.",
            "Prueba con virutas de jamón ibérico crujiente."
        ],
        servings: "2-4 personas",
        href: "/recipes/ensalada-higos-calabacin-queso-cabra",
        dataAiHint: "fig zucchini salad",
        publishedAt: "2025-08-15"
    },
    {
        id: 'ensalada-sandia-pepino-queso-fresco',
        title: "Ensalada de Sandía, Pepino y Queso Fresco con Menta",
        quote: "El calor no se quita solo abanicándose, se quita comiendo cosas frescas.",
        description: "Una ensalada fresca, ligera y de aprovechamiento, perfecta para cuando no quieres encender nada en verano. Sandía del huerto, pepino crujiente, queso fresco y menta: sabor y frescor con cero complicaciones.",
        image: "https://natirecetascaseras.wordpress.com/wp-content/uploads/2025/07/ensalada-de-sandia-pepino-y-queso-fresco-con-menta-1.jpg",
        image2: "https://natirecetascaseras.wordpress.com/wp-content/uploads/2025/07/ensalada-de-sandia-pepino-y-queso-fresco-con-menta.jpg",
        tags: ["Ensaladas", "Fruta", "Verano", "Fácil"],
        ingredients: [
            "2 tazas de sandía en cubos (sin semillas)",
            "1 pepino grande, en rodajas finas o cubos",
            "150 g de queso fresco o feta desmenuzado",
            "Un puñado de hojas de menta fresca picadas",
            "Zumo de ½ lima o limón",
            "Un chorrito de aceite de oliva virgen extra",
            "Sal y pimienta negra al gusto",
            "Opcional: semillas de sésamo o pipas de calabaza tostadas"
        ],
        steps: [
            "Coloca la sandía y el pepino en un bol.",
            "Añade el queso fresco desmenuzado y la menta picada.",
            "Aliña con el zumo de lima o limón, un chorrito de aceite de oliva, sal y pimienta.",
            "Mezcla con suavidad.",
            "Decora con semillas si quieres añadir crujiente."
        ],
        natiTip: "Si la sandía está sosa, añade un poco más de lima o una pizca de sal en escamas al servir. Si quieres darle un toque canalla, añade unas gotas de vinagre balsámico o unas hojas de albahaca mezcladas con la menta.",
        prepTime: "5 min",
        href: "/recipes/ensalada-sandia-pepino-queso-fresco",
        dataAiHint: "watermelon cucumber salad",
        publishedAt: "2025-07-22"
    },
    {
        id: 'ensalada-zanahorias-datiles-yogur',
        title: "Ensalada de Zanahorias Asadas, Dátiles y Yogur Especiado",
        quote: "La dulzura del dátil y el toque especiado del yogur son la pareja que no sabías que necesitabas.",
        description: "Una ensalada que combina el sabor dulce de las zanahorias asadas con la textura de los dátiles, el frescor de un yogur con especias y el crujiente de pistachos. Un plato perfecto para sorprender.",
        image: "https://natirecetascaseras.wordpress.com/wp-content/uploads/2025/08/ensalada-de-zanahorias-asadas-datiles-y-yogur-especiado-con-pistachos-1.jpg",
        image2: "https://natirecetascaseras.wordpress.com/wp-content/uploads/2025/08/ensalada-de-zanahorias-asadas-datiles-y-yogur-especiado-con-pistachos.jpg",
        tags: ["Ensaladas", "Verduras", "Otoño"],
        ingredients: [
            "3 zanahorias grandes, en bastones",
            "6 dátiles Medjool, sin hueso y picados",
            "150 g de yogur natural (griego o de cabra)",
            "1 cdta de comino molido",
            "1 cdta de canela en polvo",
            "Un puñado de pistachos pelados y tostados",
            "Aceite de oliva virgen extra",
            "Sal y pimienta negra"
        ],
        steps: [
            "Precalienta el horno a 200°C. Coloca las zanahorias en una bandeja con aceite, sal y pimienta. Asa durante 25 minutos hasta que estén tiernas y caramelizadas.",
            "Prepara el yogur especiado: Mezcla el yogur con el comino, la canela y una pizca de sal.",
            "Monta la ensalada: En una fuente coloca las zanahorias tibias, añade los dátiles picados y las nueces. Distribuye cucharadas del yogur especiado por encima.",
            "Termina con pistachos para darle textura y un toque verde."
        ],
        natiTip: "Si quieres darle un puntito extra, añade un chorrito de miel por encima justo antes de servir. También puedes tostar ligeramente los dátiles en la sartén para intensificar su sabor.",
        variations: [
            "Cambia los pistachos por nueces o almendras tostadas.",
            "Añade un puñado de hojas de menta fresca para un frescor extra.",
            "Usa yogur con hierbas frescas picadas en lugar de especias."
        ],
        servings: "2 personas",
        href: "/recipes/ensalada-zanahorias-datiles-yogur",
        dataAiHint: "carrot date salad",
        publishedAt: "2025-08-12"
    },
    {
        id: 'ensalada-uvas-queso-curado-apio',
        title: "Ensalada de Uvas Negras, Queso Curado y Apio",
        quote: "La uva no solo es para el vino, también para dar caña a la ensalada.",
        description: "Esta ensalada juega con el contraste entre la dulzura de las uvas, el frescor del apio y el toque potente del queso curado. La vinagreta de mostaza y miel une todo con un punto dulce y picante.",
        image: "https://natirecetascaseras.wordpress.com/wp-content/uploads/2025/08/ensalada-de-uvas-negras-queso-curado-y-apio-con-vinagreta-de-mostaza-antigua-y-miel-2.jpg",
        image2: "https://natirecetascaseras.wordpress.com/wp-content/uploads/2025/08/ensalada-de-uvas-negras-queso-curado-y-apio-con-vinagreta-de-mostaza-antigua-y-miel-1.jpg",
        tags: ["Ensaladas", "Fruta", "Otoño"],
        ingredients: [
            "200 g de uvas negras sin semillas, partidas por la mitad",
            "100 g de queso curado en lascas (manchego o similar)",
            "2 ramas de apio, en rodajas finas",
            "Hojas verdes (rúcula o canónigos) al gusto",
            "Para la vinagreta: 1 cda de mostaza antigua, 1 cda de miel, 2 cdas de vinagre de manzana, 3 cdas de aceite de oliva, Sal y pimienta"
        ],
        steps: [
            "Prepara la vinagreta: Mezcla la mostaza, miel y vinagre. Añade el aceite poco a poco batiendo. Salpimienta.",
            "Lava y parte las uvas por la mitad.",
            "Lamina el apio en rodajas finas.",
            "En un bol grande mezcla las hojas verdes, uvas, apio y las lascas de queso curado.",
            "Aliña justo antes de servir."
        ],
        natiTip: "Para potenciar el sabor, macera las uvas 10 minutos con vinagre y sal. Unas nueces garrapiñadas le dan un toque crujiente inesperado.",
        variations: [
            "Cambia las uvas negras por uvas verdes para un toque más ácido.",
            "Usa queso feta o parmesano rallado.",
            "Añade hojas de menta fresca picada."
        ],
        servings: "2 personas",
        href: "/recipes/ensalada-uvas-queso-curado-apio",
        dataAiHint: "grape cheese salad",
        publishedAt: "2025-08-13"
    },
    {
        id: 'ensalada-pasta-pesto-rucula',
        title: "Ensalada de Pasta con Pesto de Rúcula y Tomates Cherry Confitados",
        quote: "La ensalada que no se queda mustia en el táper.",
        description: "Una ensalada de pasta fresca, colorida y con sabor de verdad. El pesto de rúcula le da un toque verde canalla, y los tomates cherry confitados aportan dulzor natural que te alegrará el bocado.",
        image: "https://natirecetascaseras.wordpress.com/wp-content/uploads/2025/07/ensalada-de-pasta-con-pesto-de-rucula-y-tomates-cherry-confitados-1.jpg",
        image2: "https://natirecetascaseras.wordpress.com/wp-content/uploads/2025/07/ensalada-de-pasta-con-pesto-de-rucula-y-tomates-cherry-confitados-1.jpg",
        tags: ["Ensaladas", "Pasta", "Verano"],
        ingredients: [
            "300 g de pasta corta (fusilli, lacitos...)",
            "150 g de rúcula",
            "50 g de queso parmesano rallado",
            "50 g de nueces o piñones tostados",
            "1 diente de ajo pequeño",
            "100 ml de aceite de oliva virgen extra",
            "Zumo de 1/2 limón",
            "250 g de tomates cherry",
            "1 cda de miel o azúcar",
            "2 cdas de vinagre balsámico",
            "Sal y pimienta",
            "Un puñado de aceitunas negras (opcional)"
        ],
        steps: [
            "En sartén con aceite, añade los tomates cherry partidos a la mitad. Agrega miel, balsámico, sal y pimienta. Cocina a fuego bajo 15-20 min hasta que caramelicen.",
            "Tritura rúcula, parmesano, nueces, ajo, aceite de oliva y zumo de limón para el pesto. Ajusta de sal y pimienta.",
            "Cocina la pasta al dente, escurre y enfría.",
            "Mezcla la pasta con el pesto, los tomates confitados y las aceitunas si las usas.",
            "Prueba y ajusta de sal, pimienta o limón si es necesario."
        ],
        natiTip: "Añade un chorrito de aceite de oliva y un puñado extra de rúcula justo antes de comer para darle frescor y brillo si la llevas en táper.",
        variations: [
            "Puedes usar espinaca baby en lugar de rúcula.",
            "Añadir daditos de queso feta o mozzarella.",
            "Incorporar pollo desmechado si quieres versión con proteína."
        ],
        servings: "4 porciones",
        href: "/recipes/ensalada-pasta-pesto-rucula",
        dataAiHint: "pasta salad arugula pesto",
        publishedAt: "2025-07-16"
    },
    {
        id: 'queso-provolone-airfryer',
        title: "Queso Provolone con Tomatitos (en Airfryer, sin complicaciones)🧀",
        quote: "Si el queso se derrite, las penas también.",
        description: "Este provolone en airfryer es el típico antojito de terraza que se hace en 10 minutos sin encender el horno, con ese queso fundido, burbujeante y doradito por arriba, acompañado de tomatitos cherry que revientan de jugosos.",
        image: "https://natirecetascaseras.wordpress.com/wp-content/uploads/2025/07/f09fa780-queso-provolone-con-tomatitos-en-airfryer-sin-complicaciones.jpg",
        tags: ["Freidora de Aire", "Aperitivos", "Queso", "Fácil"],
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
        href: "/recipes/queso-provolone-airfryer",
        dataAiHint: "provolone airfryer",
        publishedAt: "2025-07-18"
    },
    {
        id: 'chips-calabacin-airfryer',
        title: "Chips de Calabacín Crujientes (en Airfryer, sin aceite y sin líos)🥒",
        quote: "Cuando el calabacín se pone crujiente, el snack se convierte en fiesta.",
        description: "Estos chips de calabacín en airfryer son el snack ideal para cuando te apetece algo crujiente, salado y que no te pese después. Quedan finos, dorados y crujientes por fuera, suaves por dentro, con un toque de sal y especias que los hace irresistibles.",
        image: "https://natirecetascaseras.wordpress.com/wp-content/uploads/2025/07/f09fa592-chips-de-calabacin-crujientes-en-airfryer-sin-aceite-y-sin-lios-1.jpg",
        image2: "https://natirecetascaseras.wordpress.com/wp-content/uploads/2025/07/f09fa592-chips-de-calabacin-crujientes-en-airfryer-sin-aceite-y-sin-lios.jpg",
        tags: ["Freidora de Aire", "Aperitivos", "Vegano", "Fácil"],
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
        href: "/recipes/chips-calabacin-airfryer",
        dataAiHint: "zucchini chips airfryer",
        publishedAt: "2025-07-15"
    },
    {
        id: 'pollo-limon-express-airfryer',
        title: "Pollo al Limón Express (en Airfryer, jugoso y con chispa)",
        quote: "El limón le quita las penas al pollo.",
        description: "Este pollo al limón en airfryer es rápido, jugoso y con ese toque fresco y chispeante que se agradece en verano. Listo en 20 minutos, sin ensuciar la cocina y sin complicarte con marinados largos.",
        image: "https://natirecetascaseras.wordpress.com/wp-content/uploads/2025/07/pollo-al-limon-express-en-airfryer-jugoso-y-con-chispa-1.jpg",
        image2: "https://natirecetascaseras.wordpress.com/wp-content/uploads/2025/07/pollo-al-limon-express-en-airfryer-jugoso-y-con-chispa.jpg",
        tags: ["Freidora de Aire", "Pollo", "Cenas", "Fácil"],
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
        href: "/recipes/pollo-limon-express-airfryer",
        dataAiHint: "lemon chicken airfryer",
        publishedAt: "2025-07-14"
    },
    {
        id: 'nuggets-caseros-airfryer',
        title: "Nuggets Caseros Crujientes (en Airfryer, sin líos)🍗",
        quote: "Los nuggets caseros siempre ganan, y sin freír, mejor aún.",
        description: "Estos nuggets caseros hechos en la freidora de aire son una bomba de sabor y textura, crujientes por fuera y jugosos por dentro, pero sin el empacho del aceite frito. Perfectos para grandes y pequeños, fáciles de hacer y con ingredientes que tienes en casa.",
        image: "https://natirecetascaseras.wordpress.com/wp-content/uploads/2025/07/f09f8d97-nuggets-caseros-crujientes-en-airfryer-sin-lios-1.jpg",
        image2: "https://natirecetascaseras.wordpress.com/wp-content/uploads/2025/07/f09f8d97-nuggets-caseros-crujientes-en-airfryer-sin-lios.jpg",
        tags: ["Freidora de Aire", "Pollo", "Aperitivos", "Fácil"],
        ingredients: [
            "500 g de pechuga de pollo picada o triturada",
            "1 huevo",
            "3 cdas de pan rallado (y un extra para rebozar)",
            "2 cdas de queso parmesano rallado (opcional)",
            "1 diente de ajo picado",
            "Sal y pimienta al gusto",
            "1 cdita de pimentón dulce o picante",
            "1 cdita de mostaza (opcional)",
            "Aceite de oliva en spray o pincel"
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
        href: "/recipes/nuggets-caseros-airfryer",
        dataAiHint: "chicken nuggets airfryer",
        publishedAt: "2025-07-13"
    },
    {
        id: 'galletas-avena-choco-airfryer',
        title: "Galletas de Avena y Chocolate en Freidora de Aire",
        description: "Estas irresistibles galletas de avena y chocolate son la elección perfecta para quienes buscan una opción saludable y exquisita. Son maravillosamente sencillas de preparar y se cocinan en un instante en la freidora de aire.",
        image: "https://natirecetascaseras.wordpress.com/wp-content/uploads/2025/04/gemini_generated_image_yicmu7yicmu7yicm.jpeg",
        image2: "https://natirecetascaseras.wordpress.com/wp-content/uploads/2025/04/gemini_generated_image_fz7k1sfz7k1sfz7k-1.jpeg",
        tags: ["Freidora de Aire", "Postres", "Galletas", "Fácil"],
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
            "En un bol grande, mezcla los ingredientes secos: avena, azúcar, bicarbonato, sal y canela.",
            "En otro bol, bate el huevo con el aceite y la leche de almendra.",
            "Vierte la mezcla húmeda sobre la seca y combina. Deja reposar 5-10 minutos.",
            "Incorpora los chips de chocolate.",
            "Forma las galletas y colócalas en la cesta de la freidora de aire, dejando espacio entre ellas.",
            "Cocina a 160°C durante 8-12 minutos, o hasta que estén doradas.",
            "Retira las galletas y déjalas enfriar en una rejilla."
        ],
        href: "/recipes/galletas-avena-choco-airfryer",
        dataAiHint: "oatmeal cookies airfryer",
        publishedAt: "2025-04-16"
    },
    {
        id: 'kiwis-en-almibar',
        title: "Deliciosos Kiwis en Almíbar: Postres Creativos y Caseros",
        description: "¿Tienes kiwis en casa y no sabes qué hacer con ellos? Dale una segunda vida a esos verdes guerreros y conviértelos en un almíbar que te salvará desayunos, postres y meriendas. Porque sí, los kiwis en almíbar no solo son fáciles de preparar, sino que también son ese toque dulce y ácido que hace que tus invitados te miren con hambre (o con admiración, que al final es lo mismo).",
        image: "https://natirecetascaseras.wordpress.com/wp-content/uploads/2021/04/dsc01923.jpg",
        tags: ["Conservas", "Postres", "Fruta", "Fácil"],
        ingredients: [
            "5 Kiwis",
            "200g de azúcar",
            "50g de miel"
        ],
        steps: [
            "Pela los kiwis y córtalos en rodajas de aproximadamente 1 cm de grosor.",
            "En un cazo, pon el agua, el azúcar y el zumo de limón. Calienta a fuego medio, removiendo hasta que el azúcar se disuelva por completo.",
            "Cuando el almíbar empiece a hervir, añade las rodajas de kiwi.",
            "Baja el fuego y cocina a fuego lento durante unos 10-15 minutos, hasta que los kiwis estén tiernos pero sin deshacerse.",
            "Retira del fuego y deja enfriar completamente en el almíbar.",
            "Guarda los kiwis en almíbar en un frasco de cristal esterilizado en la nevera."
        ],
        natiTip: "Este almíbar es perfecto para acompañar helados, yogures, o incluso para darle un toque especial a tus bizcochos. ¡No tires el almíbar sobrante, úsalo para endulzar bebidas o como base para otros postres!",
        href: "/recipes/kiwis-en-almibar",
        dataAiHint: "kiwi in syrup",
        publishedAt: "2021-04-26",
        videoUrl: "https://youtu.be/pVvKp2KVSm8"
    },
    {
        id: 'merluza-en-salsa-de-pimientos',
        title: "Merluza en Salsa de Pimientos: Un Festín de Sabores Mediterráneos",
        description: "Deliciosa merluza fresca cocinada en una suave y aromática salsa de pimientos rojos, que resalta los sabores del mar y de la tierra. Esta receta fácil y rápida es perfecta para una cena entre amigos o una comida familiar.",
        image: "https://natirecetascaseras.wordpress.com/wp-content/uploads/2025/03/gemini_generated_image_cox078cox078cox0.jpg",
        image2: "https://natirecetascaseras.wordpress.com/wp-content/uploads/2025/03/gemini_generated_image_idz81hidz81hidz8.jpg",
        tags: ["Pescados", "Comidas", "Cenas", "Fácil"],
        ingredients: [
            "4 filetes de merluza fresca",
            "2 pimientos rojos grandes",
            "1 cebolla mediana",
            "2 dientes de ajo",
            "1 vaso de vino blanco",
            "Aceite de oliva virgen extra",
            "Sal y pimienta al gusto",
            "Perejil fresco picado (para decorar)"
        ],
        steps: [
            "Prepara la salsa de pimientos: Lava y asa los pimientos rojos en el horno hasta que la piel esté quemada. Pélalos, retira las semillas y córtalos en tiras.",
            "Sofríe las verduras: Pica finamente la cebolla y los ajos. En una sartén grande, calienta aceite de oliva y sofríe la cebolla y los ajos hasta que estén dorados.",
            "Añade los pimientos y el vino: Agrega los pimientos rojos a la sartén y cocina por unos minutos. Vierte el vino blanco y deja que se evapore el alcohol.",
            "Cocina la merluza: Salpimienta los filetes de merluza y colócalos en la sartén con la salsa. Cocina a fuego lento durante unos 5-7 minutos, o hasta que la merluza esté cocida.",
            "Sirve y decora: Sirve la merluza con la salsa de pimientos y decora con perejil fresco picado."
        ],
        accompanimentSuggestions: [
            { text: "Arroz blanco", href: "#" },
            { text: "Puré de patatas", href: "#" },
            { text: "Verduras al vapor", href: "#" },
            { text: "Ensalada mixta", href: "#" },
            { text: "Pan crujiente", href: "#" },
            { text: "Patatas panaderas", href: "#" }
        ],
        href: "/recipes/merluza-en-salsa-de-pimientos",
        dataAiHint: "hake pappers sauce",
        publishedAt: "2025-03-19"
    },
    {
        id: 'berenjenas-rellenas-receta-clasica',
        title: "Berenjenas Rellenas: Receta Clásica Mediterránea",
        description: "Las berenjenas rellenas son un plato clásico de la cocina mediterránea, conocido por su sabor intenso y su versatilidad. Esta receta te guiará paso a paso para crear un plato delicioso y nutritivo que seguro encantará a todos en casa.",
        image: "https://natirecetascaseras.wordpress.com/wp-content/uploads/2025/03/gemini_generated_image_smw8mwsmw8mwsmw8.jpg",
        image2: "https://natirecetascaseras.wordpress.com/wp-content/uploads/2025/03/gemini_generated_image_wlpeqbwlpeqbwlpe-1.jpg",
        tags: ["Verduras", "Comidas", "Cenas", "Fácil"],
        ingredients: [
            "2 berenjenas grandes",
            "1 cebolla mediana picada",
            "2 dientes de ajo picados",
            "200 g de carne picada (opcional, también puedes usar vegetales)",
            "1 pimiento rojo picado",
            "400 g de tomate triturado",
            "100 g de queso rallado (mozzarella, parmesano, etc.)",
            "Aceite de oliva virgen extra",
            "Sal y pimienta al gusto",
            "Hierbas frescas (perejil, albahaca, orégano)"
        ],
        steps: [
            "Precalienta el horno a 180°C (350°F).",
            "Lava las berenjenas y córtalas por la mitad a lo largo. Con una cuchara, retira la pulpa, dejando un borde de aproximadamente 1 cm. Reserva la pulpa.",
            "Coloca las mitades de berenjena en una bandeja para horno, rocía con aceite de oliva, sal y pimienta. Hornea durante 15-20 minutos, hasta que estén tiernas.",
            "Mientras tanto, en una sartén grande, calienta aceite de oliva y sofríe la cebolla y el ajo hasta que estén dorados.",
            "Si usas carne, añádela a la sartén y cocina hasta que esté dorada. Agrega el pimiento y la pulpa de berenjena picada, y cocina durante unos minutos.",
            "Incorpora el tomate triturado, sal, pimienta y hierbas frescas. Cocina a fuego lento durante 15-20 minutos, hasta que la salsa espese.",
            "Rellena las mitades de berenjena con la mezcla de carne y verduras. Espolvorea queso rallado por encima.",
            "Hornea durante 10-15 minutos, hasta que el queso se derrita y gratine.",
            "Sirve caliente."
        ],
        accompanimentSuggestions: [
            { text: "Ensalada fresca", href: "#" },
            { text: "Arroz o cuscús", href: "#" },
            { text: "Pan crujiente", href: "#" }
        ],
        href: "/recipes/berenjenas-rellenas-receta-clasica",
        dataAiHint: "stuffed eggplants",
        publishedAt: "2025-03-17"
    },
    {
        id: 'suquet-de-merluza-y-gambas',
        title: "Suquet de Merluza y Gambas: Receta Tradicional de Cataluña",
        description: "El suquet de pescado es un plato tradicional de la cocina catalana, un guiso marinero que nos transporta a las costas del Mediterráneo con cada cucharada. En esta receta, te invito a preparar un delicioso suquet de merluza y gambas, una combinación perfecta de sabores y texturas que te hará sentir como si estuvieras disfrutando de una comida junto al mar.",
        image: "https://natirecetascaseras.wordpress.com/wp-content/uploads/2025/03/gemini_generated_image_89q70089q70089q7.jpg",
        image2: "https://natirecetascaseras.wordpress.com/wp-content/uploads/2025/03/gemini_generated_image_iulqw9iulqw9iulq.jpg",
        tags: ["Pescados", "Comidas", "Cenas", "Guisos"],
        ingredients: [
            "800 g de merluza en rodajas",
            "500 g de gambas frescas",
            "1 cebolla grande picada",
            "2 dientes de ajo picados",
            "1 pimiento verde italiano picado",
            "1 tomate maduro rallado",
            "1 patata grande pelada y troceada",
            "1 vaso de vino blanco seco",
            "Caldo de pescado (cantidad necesaria)",
            "Aceite de oliva virgen extra",
            "Sal y pimienta al gusto",
            "Perejil fresco picado"
        ],
        steps: [
            "En una cazuela grande, calienta un chorrito de aceite de oliva. Sofríe la cebolla, el ajo y el pimiento verde hasta que estén tiernos.",
            "Añade el tomate rallado y cocina durante unos minutos hasta que se evapore el líquido.",
            "Incorpora la patata troceada y el vino blanco. Deja que se evapore el alcohol.",
            "Vierte el caldo de pescado hasta cubrir los ingredientes.",
            "Cuando empiece a hervir, añade la merluza y las gambas.",
            "Cocina a fuego medio durante unos 10-15 minutos, o hasta que el pescado esté tierno y las gambas rosadas.",
            "Espolvorea con perejil fresco picado y sirve caliente."
        ],
        accompanimentSuggestions: [
            { text: "Pan tostado con alioli", href: "#" },
            { text: "Ensalada verde", href: "#" }
        ],
        href: "/recipes/suquet-de-merluza-y-gambas",
        dataAiHint: "hake shrimp suquet",
        publishedAt: "2025-03-17"
    },
    {
        id: 'merluza-sofisticada-salsa-almendras',
        title: "Merluza Sofisticada con Salsa Cremosa de Almendras, Azafrán y Limón",
        description: "Eleva un exquisito clásico plato de pescado con esta irresistible receta de merluza, donde la delicadeza del pescado blanco se entrelaza con una seductora salsa de almendras cremosa, intensificada por el aroma embriagador del azafrán y un chispeante toque cítrico del limón.",
        image: "https://natirecetascaseras.wordpress.com/wp-content/uploads/2025/04/gemini_generated_image_qnyvasqnyvasqnyv.jpeg",
        image2: "https://natirecetascaseras.wordpress.com/wp-content/uploads/2025/04/gemini_generated_image_132a8q132a8q132a.jpeg",
        tags: ["Pescados", "Comidas", "Cenas", "Gourmet"],
        ingredients: [
            "4 lomos de merluza fresca (de unos 150-200 gr cada uno), sin piel ni espinas",
            "150 gr de almendras crudas sin piel",
            "200 ml de caldo de pescado (o caldo de verduras)",
            "100 ml de nata líquida para cocinar (o leche de coco para un toque exótico adicional)",
            "El zumo de ½ limón grande",
            "Unas hebras de azafrán",
            "2 dientes de ajo pequeños, picados finamente",
            "2 cucharadas de aceite de oliva virgen extra",
            "Sal y pimienta blanca recién molida al gusto",
            "Perejil fresco picado (para decorar)",
            "Almendras laminadas tostadas (para decorar, opcional)"
        ],
        steps: [
            "Si tienes almendras enteras, puedes tostarlas ligeramente en una sartén sin aceite a fuego medio hasta que estén doradas y fragantes. Luego, tritura las almendras tostadas (o usa directamente almendra molida) hasta obtener una harina fina.",
            "En una sartén a fuego medio, calienta el aceite de oliva virgen extra y sofríe los ajos picados hasta que estén ligeramente dorados y fragantes, teniendo cuidado de que no se quemen.",
            "Añade la harina de almendras a la sartén con el ajo y cocina durante un minuto, removiendo constantemente.",
            "Vierte el caldo de pescado (o verduras) poco a poco en la sartén, removiendo vigorosamente. Añade las hebras de azafrán y deja que la salsa hierva a fuego bajo durante unos 5-7 minutos, o hasta que espese ligeramente.",
            "Incorpora la nata líquida (o leche de coco) y el zumo de limón a la salsa. Cocina a fuego bajo durante un par de minutos más. Sazona con sal y pimienta blanca al gusto.",
            "Sazona los lomos de merluza con sal y pimienta blanca. Cocínalos a la plancha, al vapor o al horno.",
            "Coloca los lomos de merluza en los platos. Cubre generosamente con la salsa cremosa de almendras. Decora con perejil fresco picado y, si lo deseas, con almendras laminadas tostadas."
        ],
        accompanimentSuggestions: [
            { text: "Arroz basmati", href: "#" },
            { text: "Puré de patatas", href: "#" },
            { text: "Espinacas salteadas", href: "#" }
        ],
        href: "/recipes/merluza-sofisticada-salsa-almendras",
        dataAiHint: "hake almond sauce",
        publishedAt: "2025-05-10"
    },
    {
        id: 'rodaballo-al-horno-con-tomates-cherry-explosivos-y-cebolla-caramelizada-de-pelicula',
        title: "¡Rodaballo al Horno con Tomates Cherry Explosivos y Cebolla Caramelizada de Película!",
        quote: "¿Harto del pescado soso que te hace bostezar? ¡Agárrate los machos (o las bragas)! Este rodaballo al horno viene con una escolta de tomates cherry que estallan en tu boca como fuegos artificiales y una cebolla caramelizada tan dulce que te hará olvidar tus penas. ¡Prepárate para un festín marino con un toque de mala leche que te dejará flipando!",
        description: "Un plato de pescado con un toque especial, combinando la suavidad del rodaballo con la dulzura de la cebolla caramelizada y la explosión de sabor de los tomates cherry.",
        image: "https://natirecetascaseras.wordpress.com/wp-content/uploads/2025/05/gemini_generated_image_ojuipojuipojuipo.jpeg",
        image2: "https://natirecetascaseras.wordpress.com/wp-content/uploads/2025/05/gemini_generated_image_i4knigi4knigi4kn.jpeg",
        tags: ["Pescados", "Comidas", "Cenas", "Gourmet"],
        ingredients: [
            "2 rodajas de rodaballo fresco (de unos 200-250 g cada una)",
            "250 g de tomates cherry, partidos por la mitad",
            "2 cebollas grandes, cortadas en juliana fina",
            "2 cucharadas de aceite de oliva virgen extra (y un poco más para el pescado)",
            "1 cucharada de mantequilla (opcional, para la cebolla)",
            "1 cucharada de azúcar moreno",
            "1 cucharada de vinagre balsámico",
            "2 dientes de ajo, picados finamente",
            "Unas ramitas de tomillo fresco",
            "Unas hojas de albahaca fresca picada",
            "Sal marina",
            "Pimienta negra recién molida",
            "Opcional: unas aceitunas negras, unas alcaparras"
        ],
        steps: [
            "Precalienta el horno a 200°C (400°F).",
            "En una sartén grande a fuego medio, calienta el aceite de oliva. Añade la cebolla y cocina a fuego bajo durante unos 20-25 minutos. Añade el azúcar y el vinagre balsámico, y cocina 5 minutos más.",
            "En la misma sartén, añade un poco de aceite de oliva y los ajos picados. Sofríe un minuto. Añade los tomates cherry, sal, pimienta y tomillo. Cocina 5-7 minutos.",
            "Salpimienta las rodajas de rodaballo y riega con aceite de oliva.",
            "Coloca el rodaballo en una fuente para horno. Distribuye la cebolla y los tomates alrededor.",
            "Hornea durante unos 12-15 minutos.",
            "Espolvorea con albahaca fresca picada y sirve."
        ],
        href: "/recipes/rodaballo-al-horno-con-tomates-cherry-explosivos-y-cebolla-caramelizada-de-pelicula",
        dataAiHint: "turbot recipe oven",
        publishedAt: "2025-05-30"
    },
    {
        id: 'receta-dorada-al-horno-con-verduras-mediterraneas',
        title: "Receta Dorada al Horno con Verduras Mediterráneas",
        description: "Disfruta de la frescura del mar con esta receta de dorada al horno, acompañada de una base de patatas tiernas y una selección de verduras mediterráneas llenas de sabor. Un plato sencillo pero elegante, ideal para cualquier ocasión.",
        image: "https://natirecetascaseras.wordpress.com/wp-content/uploads/2025/05/gemini_generated_image_dxm47vdxm47vdxm4.jpeg",
        image2: "https://natirecetascaseras.wordpress.com/wp-content/uploads/2025/05/gemini_generated_image_llwkillwkillwkil.jpeg",
        tags: ["Pescados", "Comidas", "Cenas", "Fácil"],
        ingredients: [
            "2 doradas frescas enteras (de unos 300-400 g cada una), limpias y escamadas",
            "3 patatas medianas, peladas y cortadas en rodajas",
            "1 cebolla grande, cortada en juliana",
            "1 pimiento rojo, en tiras",
            "1 pimiento verde, en tiras",
            "2 tomates maduros, en gajos",
            "4 dientes de ajo, laminados",
            "100 ml de vino blanco seco",
            "50 ml de aceite de oliva virgen extra",
            "El jugo de 1 limón",
            "1 cucharadita de orégano seco",
            "1/2 cucharadita de tomillo seco",
            "Perejil fresco picado",
            "Sal marina y pimienta negra"
        ],
        steps: [
            "Precalienta el horno a 200°C.",
            "En una fuente para horno, mezcla las patatas, cebolla, pimientos y tomates. Añade el ajo. Aliña con la mitad del aceite, vino, orégano, tomillo, sal y pimienta.",
            "Hornea las verduras 20-25 minutos.",
            "Haz cortes en la piel de las doradas y salpimienta. Riega el interior con jugo de limón.",
            "Coloca las doradas sobre las verduras. Aliña con el resto del aceite y limón y el resto de las hierbas.",
            "Hornea todo junto 15-20 minutos más.",
            "Sirve con perejil fresco por encima."
        ],
        href: "/recipes/receta-dorada-al-horno-con-verduras-mediterraneas",
        dataAiHint: "sea bream baked",
        publishedAt: "2025-05-25"
    },
    {
        id: 'salmon-marinado-casero-sabor-delicado-y-facil-de-preparar',
        title: "Salmón Marinado Casero: Sabor Delicado y Fácil de Preparar",
        description: "¿Buscas una manera deliciosa y sencilla de disfrutar del sabor fresco del salmón? El marinado es una técnica fantástica que realza su textura y le aporta un toque de sabor único. ¡Prepárate para sorprender a tu paladar!",
        image: "https://natirecetascaseras.wordpress.com/wp-content/uploads/2025/04/gemini_generated_image_pnh0v4pnh0v4pnh0.jpeg",
        image2: "https://natirecetascaseras.wordpress.com/wp-content/uploads/2025/04/gemini_generated_image_2ys81h2ys81h2ys8.jpeg",
        tags: ["Salmón", "Pescados", "Aperitivos", "Fácil"],
        ingredients: [
            "1 filete de salmón fresco de unos 500-700 gramos, con piel y sin espinas",
            "100 gramos de sal gruesa",
            "100 gramos de azúcar (blanca o moreno)",
            "1 cucharada de pimienta negra recién molida",
            "Ralladura de 1 limón (opcional)",
            "Unas ramitas de eneldo fresco picado (opcional)"
        ],
        steps: [
            "En un bol, mezcla la sal, el azúcar y la pimienta. Si deseas, añade la ralladura de limón y el eneldo picado.",
            "Coloca el filete de salmón en una fuente y cúbrelo generosamente por ambos lados con la mezcla de marinado.",
            "Envuelve el salmón en papel film y refrigera durante al menos 12 horas y hasta 24 horas.",
            "Pasado el tiempo de marinado, enjuaga bien el salmón bajo agua fría.",
            "Seca el salmón cuidadosamente con papel de cocina."
        ],
        natiTip: "El salmón marinado es delicioso en tostadas, ensaladas, wraps, o como parte de una tabla de quesos.",
        href: "/recipes/salmon-marinado-casero-sabor-delicado-y-facil-de-preparar",
        dataAiHint: "marinated salmon gravlax",
        publishedAt: "2025-04-25"
    },
    {
        id: 'como-hacer-cazon-adobado-con-champinones-casero',
        title: "Cómo Hacer Cazón Adobado con Champiñones Casero",
        description: "El cazón adobado es un clásico de la cocina andaluza. Te propongo una versión con champiñones que realza aún más su delicioso sabor, añadiendo una textura terrosa y un matiz umami que complementa perfectamente el pescado.",
        image: "https://natirecetascaseras.wordpress.com/wp-content/uploads/2025/03/gemini_generated_image_i7cwwyi7cwwyi7cw.jpg",
        image2: "https://natirecetascaseras.wordpress.com/wp-content/uploads/2025/03/gemini_generated_image_1hc65r1hc65r1hc6.jpg",
        tags: ["Pescados", "Comidas", "Cenas", "Fácil"],
        ingredients: [
            "1 kg de cazón fresco, cortado en filetes",
            "250 g de champiñones, laminados",
            "4 dientes de ajo, picados",
            "1 cebolla mediana, picada",
            "1 pimiento verde, picado",
            "1 pimiento rojo, picado",
            "1 hoja de laurel",
            "1 cucharadita de pimentón dulce",
            "1/2 cucharadita de comino molido",
            "1/4 cucharadita de orégano seco",
            "1 vaso de vino blanco",
            "Aceite de oliva virgen extra",
            "Vinagre de Jerez",
            "Sal y pimienta al gusto",
            "Perejil fresco picado (para decorar)"
        ],
        steps: [
            "En un bol, mezcla pimentón, comino, orégano, ajo, sal, pimienta y vinagre. Marina el cazón durante al menos 30 minutos.",
            "En una sartén grande, calienta aceite y sofríe la cebolla, los pimientos y el laurel.",
            "Incorpora los champiñones y cocina hasta que estén dorados.",
            "Añade el cazón adobado, vierte el vino blanco y cocina a fuego medio hasta que el pescado esté tierno y la salsa se reduzca.",
            "Sirve y decora con perejil fresco."
        ],
        accompanimentSuggestions: [
            { text: "Patatas fritas o asadas", href: "#" },
            { text: "Ensalada mixta", href: "#" }
        ],
        href: "/recipes/como-hacer-cazon-adobado-con-champinones-casero",
        dataAiHint: "dogfish marinade mushrooms",
        publishedAt: "2025-03-27"
    },
    {
        id: 'judias-verdes-rebozadas-tempura',
        title: "Judías verdes rebozadas en tempura: receta fácil, crujiente y lista en 5 minutos",
        quote: "Olvídate del pescado, el verdadero protagonista hoy es el ‘pescado de huerta’: unas judías verdes rebozadas que te harán crujir de placer en solo 5 minutos.",
        description: "¿Quién dijo que las judías verdes son aburridas? Prepárate para convertir unas simples habichuelas en el snack crujiente que no sabías que necesitabas. Estas judías rebozadas en tempura son el famoso “pescado de huerta”, una receta rápida, fácil y con cero complicaciones, perfecta para que hasta los peques se coman la verdura sin rechistar.",
        image: "https://natirecetascaseras.wordpress.com/wp-content/uploads/2022/03/dsc08545-2.jpg",
        tags: ["Verduras", "Aperitivos", "Vegano", "Fácil"],
        ingredients: [
            "Judías de bote cocidas (cantidad al gusto)",
            "150 g de harina de garbanzos",
            "200 ml de agua",
            "Sal al gusto",
            "Aceite de girasol para freír"
        ],
        steps: [
            "Prepara la tempura: En un bol, mezcla la harina de garbanzos con el agua y una pizca de sal hasta obtener una mezcla ligera y sin grumos. Debe quedar una masa algo líquida, tipo crepe fina.",
            "Escurre bien las judías de bote para evitar que el rebozado quede aguado.",
            "Calienta abundante aceite de girasol en una sartén o freidora a temperatura media-alta (unos 180 °C).",
            "Pasa las judías por la tempura, cubriéndolas bien sin que queden en exceso.",
            "Fríe las judías en el aceite caliente hasta que estén doradas y crujientes, unos 2-3 minutos.",
            "Escurre sobre papel absorbente para quitar el exceso de aceite.",
            "Sírvelas calentitas y prepárate para que te pidan repetir."
        ],
        natiTip: "Guarda un puñado de pan rallado mezclado con kikos machacados para el rebozado final. Crocante brutal.",
        variations: [
            "Cambia la harina de garbanzo por harina de trigo si prefieres algo más clásico.",
            "Añade un poco de pimienta negra o pimentón dulce a la tempura para un toque extra de sabor.",
            "Para versión más ligera, prueba a hornear las judías rebozadas en lugar de freírlas."
        ],
        accompanimentSuggestions: [
            { text: "Salsa de yogur con limón y menta para mojar.", href: "#" },
            { text: "Mayonesa picante o alioli casero.", href: "#" },
            { text: "Ensalada fresca con tomate y cebolla roja para equilibrar el crujiente.", href: "#" }
        ],
        href: "/recipes/judias-verdes-rebozadas-tempura",
        dataAiHint: "tempura green beans",
        publishedAt: "2025-07-01",
        videoUrl: "https://youtu.be/61PP_xHuEVo"
    },
    {
        id: 'croquetas-de-pollo-caseras-y-crujientes',
        title: "Croquetas de Pollo Caseras y Crujientes (con Toque Canalla de Mostaza Antigua)",
        quote: "Las croquetas de pollo de toda la vida… pero con un giro inesperado que dejará a las de otros blogs en modo principiante 🤭✨",
        description: "Las croquetas de toda la vida, pero hechas con la rebeldía que en otros blogs no se atreven. Aquí no hay croqueta mazacote ni besamel chiclosa. Aquí hay magia cremosa con un ingrediente sorpresa que levanta cejas: mostaza antigua. Sí, dije mostaza. Y no, no me importa lo que digan los puristas. 😉",
        image: "https://natirecetascaseras.wordpress.com/wp-content/uploads/2025/09/croquetas-de-pollo-caseras-y-crujientes-con-toque-canalla-de-mostaza-antigua-2.png",
        image2: "https://natirecetascaseras.wordpress.com/wp-content/uploads/2025/09/croquetas-de-pollo-caseras-y-crujientes-con-toque-canalla-de-mostaza-antigua.png",
        tags: ["Pollo", "Aperitivos", "Fácil"],
        ingredients: [
            "250 g de pollo cocido o asado, desmenuzado",
            "1 cebolla pequeña",
            "70 g de mantequilla",
            "80 g de harina",
            "750 ml de leche entera",
            "1 cucharadita de mostaza antigua (toque sorpresa)",
            "Sal, pimienta y nuez moscada al gusto",
            "2 huevos",
            "Pan rallado",
            "Aceite para freír"
        ],
        steps: [
            "Sofríe la cebolla bien picada en la mantequilla hasta que quede tierna.",
            "Añade la harina y cocina 2 minutos para quitar el sabor a crudo.",
            "Incorpora la leche poco a poco sin dejar de batir hasta obtener una bechamel cremosa.",
            "Añade el pollo desmenuzado, sal, pimienta, nuez moscada y la cucharadita de mostaza antigua.",
            "Cocina 5 minutos más hasta que espese. Pasa la mezcla a una fuente, cubre con film y deja enfriar en la nevera mínimo 4 horas.",
            "Forma las croquetas, pásalas por huevo batido y pan rallado.",
            "Fríelas en abundante aceite caliente hasta dorar."
        ],
        natiTip: "Guarda un puñado de pan rallado mezclado con kikos machacados para el rebozado final. Crocante brutal.",
        variations: [
            "Sustituye la mostaza por curry → versión exótica.",
            "Añade queso manchego → versión potente."
        ],
        accompanimentSuggestions: [
            { text: "Salsita de yogur y limón que corta la grasa y refresca.", href: "#" }
        ],
        href: "/recipes/croquetas-de-pollo-caseras-y-crujientes",
        dataAiHint: "chicken croquettes",
        publishedAt: "2025-09-01"
    },
    {
        id: 'empanada-de-atun-nacidas-y-pescadas',
        title: "Empanada de Atún “Nacidas y Pescadas” — La Más Guay del Internet",
        quote: "Si esta empanada fuera persona, sería esa amiga que te saca una sonrisa hasta en lunes por la mañana.",
        description: "¿Y qué significa “Nacidas y Pescadas”? Pues es como decir que esta empanada tiene lo mejor de dos mundos: está hecha con todo el amor y la gracia de la cocina casera (nacida en casa, claro), pero con el punch y la frescura que solo el atún “pescado” del mar puede dar. O sea, que es una receta que sabe lo que quiere y lo que hace — con alma, sabor y un toque canalla que no se olvida.",
        image: "https://natirecetascaseras.wordpress.com/wp-content/uploads/2025/07/empanada-de-atun-nacidas-y-pescadas-e28094-la-mas-guay-del-internet-1.jpg",
        image2: "https://natirecetascaseras.wordpress.com/wp-content/uploads/2025/07/empanada-de-atun-nacidas-y-pescadas-e28094-la-mas-guay-del-internet.jpg",
        tags: ["Pescados", "Comidas", "Cenas"],
        ingredients: [
            "Para la masa: 400 g de harina de trigo, 150 ml de agua tibia, 80 ml de aceite de oliva virgen extra, 1 cucharadita de sal fina, 1 cucharadita de pimentón dulce, 10 g de levadura fresca o 4 g de levadura seca",
            "Para el relleno: 2 latas grandes de atún en aceite, 1 cebolla grande, finamente picada, 1 pimiento rojo pequeño, en daditos, 2 dientes de ajo, picaditos, 2 tomates maduros, rallados, 1 cucharadita de pimentón picante (opcional), 1 cucharadita de comino molido, 1 puñado de aceitunas verdes en rodajas, 2 huevos duros picados (opcional), Sal y pimienta negra al gusto, Un chorrito de vino blanco",
            "Para pincelar: 1 huevo batido con una pizca de sal y pimentón dulce"
        ],
        steps: [
            "Mezcla la harina, la sal y el pimentón dulce. Disuelve la levadura en el agua tibia y déjala activarse. Añade el aceite y la mezcla de levadura al bol con la harina. Amasa hasta conseguir una masa suave y elástica. Deja reposar tapada durante 1 hora.",
            "En una sartén, calienta aceite del atún y sofríe la cebolla, el pimiento y el ajo. Añade el tomate, el pimentón y el comino. Cocina hasta que espese. Incorpora el atún, las aceitunas y el vino blanco. Cocina unos minutos más y deja enfriar. Añade los huevos duros.",
            "Divide la masa en dos. Extiende la base y colócala en una bandeja. Rellena. Extiende la tapa y cubre. Sella los bordes y haz unos cortes arriba.",
            "Pincela con huevo batido y pimentón.",
            "Hornea a 200ºC durante 30-35 minutos o hasta que esté dorada."
        ],
        natiTip: "Si quieres subir la apuesta, añade un chorrito de salsa de soja al sofrito para dar un toque umami inesperado o una pizca de chile en polvo para el toque picante canalla. ¡Pura rebeldía!",
        href: "/recipes/empanada-de-atun-nacidas-y-pescadas",
        dataAiHint: "tuna empanada",
        publishedAt: "2025-07-26"
    },
    {
        id: 'patatas-al-ajillo-con-tomillo',
        title: "Patatas al Ajillo con Tomillo: Un Festín de Aromas Mediterráneos",
        quote: "Imagina unas patatas doradas y crujientes por fuera, tiernas y cremosas por dentro, impregnadas del aroma embriagador del ajo y el tomillo fresco.",
        description: "Esta receta te guiará para crear un plato sencillo pero lleno de sabor, perfecto para acompañar carnes, pescados o simplemente disfrutar como una tapa deliciosa.",
        image: "https://natirecetascaseras.wordpress.com/wp-content/uploads/2025/03/gemini_generated_image_52x9eg52x9eg52x9.jpg",
        tags: ["Salsas y Guarniciones", "Vegano", "Fácil"],
        ingredients: [
            "1 kg de patatas pequeñas (preferiblemente de piel fina)",
            "6 dientes de ajo",
            "4 ramitas de tomillo fresco",
            "100 ml de aceite de oliva virgen extra",
            "Sal gruesa",
            "Pimienta negra recién molida (opcional)"
        ],
        steps: [
            "Lava y corta las patatas. Puedes cocerlas 5-7 minutos para que queden más cremosas.",
            "Pela y lamina los ajos.",
            "Calienta el aceite en una sartén y sofríe los ajos laminados.",
            "Incorpora las patatas y el tomillo. Salpimienta al gusto.",
            "Cocina a fuego medio-bajo durante 20-30 minutos, removiendo, hasta que estén doradas y tiernas.",
            "Retira el tomillo y sirve caliente."
        ],
        natiTip: "Puedes añadirle un toque de pimentón dulce o picante a las patatas, para darle un sabor extra.",
        variations: [
            "Añade pimentón dulce o picante.",
            "Usa romero en lugar de tomillo."
        ],
        videoUrl: "https://youtu.be/QICo8ZArudQ",
        href: "/recipes/patatas-al-ajillo-con-tomillo",
        dataAiHint: "garlic potatoes thyme",
        publishedAt: "2025-03-04"
    },
    {
        id: 'burrito-de-pescado-enchilado',
        title: "Burrito de Pescado Enchilado: Explosión de Sabor",
        description: "Descubre una explosión de sabor con este original burrito de pescado enchilado. La combinación exótica de mango dulce, el toque crujiente del repollo morado y el pescado sazonado en salsa enchilada te sorprenderá. ¡Una receta fresca y deliciosa para salir de lo común!",
        image: "https://natirecetascaseras.wordpress.com/wp-content/uploads/2025/04/gemini_generated_image_w666k1w666k1w666.jpeg",
        image2: "https://natirecetascaseras.wordpress.com/wp-content/uploads/2025/04/gemini_generated_image_pl839wpl839wpl83.jpeg",
        tags: ["Pescados", "Comidas", "Cenas", "Fácil", "Mexicana"],
        ingredients: [
            "600 g de filetes de pescado blanco firme (bacalao, tilapia), cortados en tiras",
            "2 cucharadas de aceite de oliva",
            "2 cucharadas de pasta de chile ancho o salsa enchilada",
            "1 cucharadita de comino molido",
            "1/2 cucharadita de orégano seco",
            "Sal y pimienta",
            "Arroz de Cilantro y Lima: 2 tazas de arroz cocido, jugo de 1 lima, 1/4 taza de cilantro",
            "Repollo Morado: 2 tazas de repollo rallado, jugo de 1/2 naranja, 1 cda de vinagre de manzana, 1 cdita de miel",
            "Pico de Gallo de Mango: 1 mango en cubitos, 1/2 cebolla roja picada, 1 jalapeño picado, jugo de 1/2 lima, 1/4 taza de cilantro",
            "4 tortillas de harina grandes",
            "1 aguacate en láminas",
            "Salsa cremosa de chipotle o sriracha mayo (opcional)"
        ],
        steps: [
            "Marinar el pescado en una mezcla de aceite, pasta de chile, comino, orégano, sal y pimienta por 15 minutos.",
            "Cocinar el pescado en una sartén caliente 3-5 minutos por lado.",
            "Preparar el arroz mezclando los ingredientes.",
            "Preparar el repollo mezclando los ingredientes.",
            "Preparar el pico de gallo mezclando los ingredientes.",
            "Calentar las tortillas.",
            "Montar los burritos con todos los ingredientes preparados.",
            "Enrollar y servir inmediatamente."
        ],
        variations: [
            "Puedes usar otros pescados blancos firmes como el mahi-mahi o incluso camarones.",
            "Ajusta la cantidad de picante a tu gusto.",
            "Añade frijoles negros o queso Monterey Jack."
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
            "Termina con chips de plátano crujientes y, si quieres, espolvorea un poco de cacao para contrastar.",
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

    

    


