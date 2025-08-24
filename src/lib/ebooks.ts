
export interface Ebook {
  id: string;
  title: string;
  description: string;
  price?: string;
  image: string;
  href: string;
  dataAiHint: string;
  isStoreItem?: boolean;
}

export const allEbooks: Ebook[] = [
  // --- Ebooks de la tienda ---
  {
    id: 'panes-caseros',
    title: "7 Recetas de mis mejores panes caseros",
    description: "Descubre mi pasión por la masa madre y el pan recién hecho. Te enseño mis panes preferidos, desde un pan de soda hasta uno de remolacha que te sorprenderá.",
    price: "2,95€",
    image: "https://natirecetascaseras.wordpress.com/wp-content/uploads/2022/06/e-books-7-recetas-de-panes-caseros-1-3.jpg",
    href: "https://payhip.com/b/eu14Y",
    dataAiHint: "homemade bread ebook",
    isStoreItem: true,
  },
  {
    id: 'conservas-sorpresa',
    title: "Conservas: 15 Recetas para sorprender",
    description: "Un ebook muy útil con recetas básicas para aprovechar al máximo cada producto. Prepara galletas, bizcochos y masas deliciosas. ¡Te va a encantar!",
    price: "3,95€",
    image: "https://natirecetascaseras.wordpress.com/wp-content/uploads/2025/08/conservas.webp",
    href: "https://payhip.com/b/5ko1N",
    dataAiHint: "preserves recipes ebook",
    isStoreItem: true,
  },
  {
    id: 'freidora-de-aire',
    title: "7 Recetas en freidora de aire Cosori",
    description: "Sácale el máximo partido a tu freidora de aire con 7 recetas sencillas, crujientes y deliciosas. ¡Cocina más sano y sin complicaciones!",
    price: "3,95€",
    image: "https://natirecetascaseras.wordpress.com/wp-content/uploads/2024/11/7-recetas-en-freidora-de-aire-cosori.jpg",
    href: "https://payhip.com/b/uiKUy",
    dataAiHint: "air fryer recipes ebook",
    isStoreItem: true,
  },
  // --- Ebooks de regalo / exclusivos ---
  {
    id: 'ebook-premio-ruleta',
    title: "E-book Exclusivo: 8 Bizcochos con Alma",
    description: "¡Premio! Has ganado este e-book exclusivo con 8 de mis bizcochos caseros preferidos. ¡A hornear se ha dicho!",
    image: "https://natirecetascaseras.wordpress.com/wp-content/uploads/2025/08/8-bizcochos-caseros-con-alma-que-no-puedes-dejar-de-probar-1.jpg",
    href: "https://payhip.com/b/QsgBe",
    dataAiHint: "homemade sponge cake ebook",
    isStoreItem: false,
  },
  {
    id: 'bizcochos-con-alma',
    title: "E-book Regalo: Galletas Irresistibles",
    description: "¡Gracias por unirte a mi locura culinaria! Aquí tienes tu regalo de bienvenida: un e-book con mis mejores recetas de galletas. ¡Espero que las disfrutes!",
    image: "https://natirecetascaseras.wordpress.com/wp-content/uploads/2025/08/blue-modern-woman-fashion-magazine-covers.jpg",
    href: "https://payhip.com/b/Pdjiy",
    dataAiHint: "cookie recipes ebook",
    isStoreItem: false,
  },
];

export const storeEbooks = allEbooks.filter(ebook => ebook.isStoreItem);
export const giftEbook = allEbooks.find(ebook => ebook.id === 'bizcochos-con-alma')!;
export const prizeEbooks = allEbooks.filter(ebook => ebook.id === 'ebook-premio-ruleta');

