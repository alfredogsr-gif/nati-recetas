
'use client';

import Link from 'next/link';
import { Youtube, Instagram, Globe, Facebook } from 'lucide-react';
import { Card, CardContent } from './ui/card';

const TikTokIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 2859 3333"
    shapeRendering="geometricPrecision"
    textRendering="geometricPrecision"
    imageRendering="optimizeQuality"
    fillRule="evenodd"
    clipRule="evenodd"
    {...props}
  >
    <path d="M2081 0c55 473 319 755 778 781v592c-270 16-365 155-458 298-73 115-181 222-283 343-201 241-333 509-373 825-21 165-33 343-34 523H1003V665c379-81 622-423 622-781H0V0h2081zM2859 2106c-271 21-356 168-451 310-100 151-224 293-346 450-179 233-311 509-348 831-22 193-29 397-29 606v-1c-13 14-27 25-41 36-111 86-248 132-392 132-154 0-291-52-393-146-104-96-162-225-162-368 0-149 57-279 160-370 102-89 238-139 391-139 45 0 89 7 131 20v-592c-232-1-456-112-612-297C892 1992 783 1743 783 1475c0-344 246-621 622-621 17 0 34 1 51 2v592c-15-1-30-1-45-1-112 0-213 44-283 123-73 81-111 182-111 294 0 115 41 218 111 294 69 76 171 115 391-139 45 0 89 7 131 20v-592c-205-25-385-139-509-298-129-164-209-363-209-585 0-403 328-728 732-728 23 0 45 1 67 3v592c-18-2-36-3-55-3-112 0-214 44-283 124-73 81-111 183-111 295 0 116 41 219 111 296 70 76 172 116 284 116 49 0 96-9 140-26v553c65 12 131 18 198 18 297 0 549-123 759-338 196-202 313-469 313-774v-1c-12-12-24-24-36-36z" />
  </svg>
);

export default function AppFooter() {
    const currentYear = new Date().getFullYear();

    const socialLinks = [
        { name: 'Website', href: 'https://natirecetascaseras.com', icon: <Globe className="h-8 w-8 text-primary" />, phrase: "Mi casa digital" },
        { name: 'YouTube', href: 'https://www.youtube.com/@natirecetascaseras', icon: <Youtube className="h-8 w-8 text-primary" />, phrase: "Recetas en movimiento" },
        { name: 'Instagram', href: 'https://www.instagram.com/natirecetas/', icon: <Instagram className="h-8 w-8 text-primary" />, phrase: "Fotos que dan hambre" },
        { name: 'TikTok', href: 'https://www.tiktok.com/@natirecetas?is_from_webapp=1&sender_device=pc', icon: <TikTokIcon className="h-8 w-8 fill-primary" />, phrase: "Cocina en 60 segundos" },
        { name: 'Facebook', href: 'https://www.facebook.com/Natirecetascaseras', icon: <Facebook className="h-8 w-8 text-primary" />, phrase: "El salseo del día" },
    ]

    return (
        <footer className="bg-muted/50 text-muted-foreground mt-auto py-12 px-4 md:px-6 no-print hidden md:block">
            <div className="container mx-auto text-center">
                 <div className="mb-8">
                    <h3 className="text-2xl font-bold text-foreground">¿Hablamos?</h3>
                    <p>Me encontrarás en mis redes, ¡donde siempre se está cociendo algo!</p>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6 mb-12">
                    {socialLinks.map(link => (
                        <a href={link.href} target="_blank" rel="noopener noreferrer" key={link.name} className="group">
                            <Card className="bg-card hover:bg-accent hover:border-primary/30 transition-all duration-300 transform hover:-translate-y-1 h-full">
                                <CardContent className="p-6 flex flex-col items-center justify-center gap-3 text-center">
                                    {link.icon}
                                    <span className="font-semibold text-foreground">{link.name}</span>
                                    <p className="text-sm text-muted-foreground">{link.phrase}</p>
                                </CardContent>
                            </Card>
                        </a>
                    ))}
                </div>
                 <div className="text-center md:text-center text-sm space-y-2">
                    <p className="font-semibold text-foreground mb-1">Nati Recetas Caseras 🍃</p>
                    <p>&copy; {currentYear} Creada con amor por Nati. Todos los derechos reservados.</p>
                    <div className="flex justify-center items-center gap-4 text-xs text-muted-foreground/80">
                        <Link href="/privacy-policy" className="hover:text-primary transition-colors">Política de Privacidad</Link>
                        <span className="select-none">|</span>
                        <Link href="/legal-notice" className="hover:text-primary transition-colors">Aviso Legal</Link>
                    </div>
                </div>
            </div>
        </footer>
    )
}
