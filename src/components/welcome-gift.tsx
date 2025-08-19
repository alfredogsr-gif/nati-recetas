
'use client';

import { useState, useEffect } from 'react';
import { Button } from './ui/button';
import { Gift, Download, X } from 'lucide-react';
import Image from 'next/image';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog';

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
        // Add a small delay to allow the main page to render first
        const timer = setTimeout(() => {
             setIsVisible(true);
        }, 500);
        return () => clearTimeout(timer);
    }
  }, []);

  const handleDismiss = () => {
    localStorage.setItem(LOCAL_STORAGE_KEY, 'true');
    setIsVisible(false);
  };

  return (
    <Dialog open={isVisible} onOpenChange={(open) => !open && handleDismiss()}>
        <DialogContent className="max-w-2xl p-0 overflow-hidden rounded-2xl shadow-2xl">
            <div className="grid md:grid-cols-2 items-center">
                <div className="p-8 order-2 md:order-1">
                    <DialogHeader>
                         <div className="flex items-center gap-3 mb-2">
                            <Gift className="w-6 h-6 text-primary" />
                            <h2 className="text-sm font-semibold uppercase tracking-wider text-primary">Un Regalo Para Ti</h2>
                        </div>
                        <DialogTitle className="text-3xl font-bold text-left !mb-3">{GIFT_EBOOK.title}</DialogTitle>
                        <DialogDescription className="text-muted-foreground text-base text-left">
                           {GIFT_EBOOK.description}
                        </DialogDescription>
                    </DialogHeader>
                     <Button asChild size="lg" className="mt-6 w-full md:w-auto">
                        <a href={GIFT_EBOOK.href} target="_blank" rel="noopener noreferrer" onClick={handleDismiss}>
                            <Download className="mr-2 h-5 w-5" />
                            ¡Lo quiero!
                        </a>
                    </Button>
                </div>
                <div className="order-1 md:order-2 h-64 md:h-[450px] overflow-hidden">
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
             {/* The default close button is hidden, so we provide our own that calls handleDismiss */}
        </DialogContent>
    </Dialog>
  );
}
