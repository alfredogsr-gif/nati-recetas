import type {Metadata} from 'next';
import './globals.css';
import { SidebarProvider, SidebarInset } from '@/components/ui/sidebar';
import AppSidebar from '@/components/app-sidebar';
import AppHeader from '@/components/app-header';
import { Toaster } from "@/components/ui/toaster";

export const metadata: Metadata = {
  title: 'Recetas Mágicas',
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
        <link href="https://fonts.googleapis.com/css2?family=PT+Sans:ital,wght@0,400;0,700;1,400;1,700&display=swap" rel="stylesheet" />
        <ThemeScript />
      </head>
      <body className="font-body antialiased">
        <SidebarProvider>
          <AppSidebar />
          <SidebarInset>
            <div className="flex flex-col h-full">
              <AppHeader />
              <main className="flex-1 p-4 sm:p-6 lg:p-8 overflow-y-auto">
                {children}
              </main>
            </div>
          </SidebarInset>
        </SidebarProvider>
        <Toaster />
      </body>
    </html>
  );
}
