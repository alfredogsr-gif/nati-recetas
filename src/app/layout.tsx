
import type {Metadata} from 'next';
import './globals.css';
import AppHeader from '@/components/app-header';
import { Toaster } from "@/components/ui/toaster";
import { BottomNav } from '@/components/bottom-nav';

export const metadata: Metadata = {
  title: 'Nati Recetas',
  description: 'Tu app de recetas para explorar, guardar y cocinar.',
};

const ThemeScript = () => (
    <script
      dangerouslySetInnerHTML={{
        __html: `
(function() {
  function getTheme() {
    const theme = window.localStorage.getItem('theme');
    if (theme === 'dark' || theme === 'light') return theme;
    if (window.matchMedia('(prefers-color-scheme: dark)').matches) return 'dark';
    return 'light';
  }
  const theme = getTheme();
  if (theme === 'dark') {
    document.documentElement.classList.add('dark');
  }
})();
        `,
      }}
    />
);

const AdPlaceholder = () => (
  <div className="h-14 w-full flex items-center justify-center bg-muted/50 text-center text-xs text-muted-foreground px-4 no-print md:hidden">
    Este espacio está reservado para un anuncio... o para recordarte que dejes de mirar el móvil y te pongas a cocinar. 😉
  </div>
);

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=PT+Sans:wght@400;700&display=swap" rel="stylesheet" />
        <ThemeScript />
      </head>
      <body className="font-body antialiased bg-background">
        <div className="flex flex-col h-full">
          <AppHeader />
          <main className="flex-1 p-4 sm:p-6 lg:p-8 overflow-y-auto mb-32 md:mb-0">
            {children}
          </main>
          <div className='md:hidden'>
            <AdPlaceholder />
            <BottomNav />
          </div>
          <div className='hidden md:block'>
            <BottomNav />
          </div>
        </div>
        <Toaster />
      </body>
    </html>
  );
}
