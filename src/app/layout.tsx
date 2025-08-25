
import type {Metadata} from 'next';
import './globals.css';
import AppHeader from '@/components/app-header';
import { Toaster } from "@/components/ui/toaster";
import { BottomNav } from '@/components/bottom-nav';
import AppFooter from '@/components/app-footer';
import { DesktopSidebar } from '@/components/desktop-sidebar';
import { cn } from '@/lib/utils';

export const metadata: Metadata = {
  title: 'Nati Recetas Caseras',
  description: 'Tu app de recetas para explorar, guardar y cocinar.',
  viewport: {
    width: 'device-width',
    initialScale: 1,
    maximumScale: 1,
    userScalable: false,
  },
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
        <link href="https://fonts.googleapis.com/css2?family=PT+Sans:wght@400;700&family=Dancing+Script:wght@700&display=swap" rel="stylesheet" />
        <ThemeScript />
      </head>
      <body className="font-body antialiased bg-background">
        <div className="flex min-h-screen">
          <DesktopSidebar />
          <div className="flex flex-col flex-1">
            <AppHeader />
            <main className={cn(
              "flex-1 p-4 sm:p-6 lg:p-8 overflow-y-auto mb-16 md:mb-0 no-scrollbar"
            )}>
              {children}
            </main>
            <BottomNav />
            <AppFooter />
          </div>
        </div>
        <Toaster />
      </body>
    </html>
  );
}
