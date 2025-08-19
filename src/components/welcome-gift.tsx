
'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Gift, Download, X } from 'lucide-react';
import Image from 'next/image';

const GIFT_EBOOK = {
  title: "8 Bizcochos Caseros con Alma",
  description: "¡Gracias por unirte a mi locura culinaria! Aquí tienes tu regalo de bienvenida: un e-book con 8 de mis bizcochos caseros preferidos. ¡Espero que los disfrutes!",
  image: "https://natirecetascaseras.wordpress.com/wp-content/uploads/2025/08/8-bizcochos-caseros-con-alma-que-no-puedes-dejar-de-probar-1.jpg",
  href: "https://payhip.com/b/QsgBe",
  dataAiHint: "homemade sponge cake ebook"
};

const LOCAL_STORAGE_KEY = 'welcomeGiftDismissed';

export default function WelcomeGift() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // This code runs only on the client
    const dismissed = localStorage.getItem(LOCAL_STORAGE_KEY);
    if (!dismissed) {
      setIsVisible(true);
    }
  }, []);

  const handleDismiss = () => {
    localStorage.setItem(LOCAL_STORAGE_KEY, 'true');
    setIsVisible(false);
  };

  if (!isVisible) {
    return null;
  }

  return (
    <div className="relative">
        <Card className="w-full overflow-hidden shadow-2xl rounded-3xl bg-gradient-to-br from-primary/10 via-background to-background border-primary/20">
            <div className="grid md:grid-cols-2 items-center">
                <div className="p-8 order-2 md:order-1">
                    <div className="flex items-center gap-3 mb-2">
                        <Gift className="w-6 h-6 text-primary" />
                        <h2 className="text-sm font-semibold uppercase tracking-wider text-primary">Un Regalo Para Ti</h2>
                    </div>
                    <CardTitle className="text-3xl font-bold mb-3">{GIFT_EBOOK.title}</CardTitle>
                    <CardDescription className="text-muted-foreground mb-6">
                        {GIFT_EBOOK.description}
                    </CardDescription>
                    <Button asChild size="lg">
                        <a href={GIFT_EBOOK.href} target="_blank" rel="noopener noreferrer">
                            <Download className="mr-2 h-5 w-5" />
                            ¡Lo quiero!
                        </a>
                    </Button>
                </div>
                <div className="order-1 md:order-2 h-64 md:h-full">
                    <Image
                        src={GIFT_EBOOK.image}
                        alt={GIFT_EBOOK.title}
                        width={500}
                        height={500}
                        className="w-full h-full object-cover object-center"
                        data-ai-hint={GIFT_EBOOK.dataAiHint}
                    />
                </div>
            </div>
        </Card>
        <Button 
            variant="ghost" 
            size="icon" 
            onClick={handleDismiss} 
            className="absolute top-4 right-4 bg-black/20 text-white hover:bg-black/40 rounded-full h-8 w-8 z-10"
        >
            <X className="h-5 w-5" />
            <span className="sr-only">Cerrar regalo</span>
        </Button>
    </div>
  );
}
