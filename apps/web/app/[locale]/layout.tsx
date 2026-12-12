import { notFound } from 'next/navigation';
import { locales, type Locale } from '@/i18n';
import { LocaleSwitcher } from '@/components/locale-switcher';
import { NextIntlClientProvider } from 'next-intl';
import { getMessages } from 'next-intl/server';
import '@/app/globals.css';

interface LayoutProps {
  children: React.ReactNode;
  params: Promise<{ locale: Locale }>;
}

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export default async function LocaleLayout({ children, params }: LayoutProps) {
  const resolvedParams = await params;
  const locale = resolvedParams.locale;

  if (!locales.includes(locale)) {
    notFound();
  }

  const isRTL = locale === 'ar';
  const messages = await getMessages();

  return (
    <html lang={locale} dir={isRTL ? 'rtl' : 'ltr'}>
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link
          href="https://fonts.googleapis.com/css2?family=IBM+Plex+Sans+Arabic:wght@400;600&family=Inter:wght@400;600&display=swap"
          rel="stylesheet"
        />
      </head>
      <NextIntlClientProvider messages={messages}>
        <body className="min-h-screen bg-background font-body antialiased">
          <header className="border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 sticky top-0 z-50">
            <div className="container mx-auto flex h-16 items-center justify-between px-4">
              <div className="flex items-center gap-4">
                <span className="text-xl font-bold text-primary">BME ERP</span>
              </div>
              <nav className="flex items-center gap-4">
                <LocaleSwitcher />
              </nav>
            </div>
          </header>
          <main className="container mx-auto py-8 px-4">{children}</main>
          <footer className="border-t py-8">
            <div className="container mx-auto px-4 text-center text-sm text-muted-foreground">
              BME ERP &copy; {new Date().getFullYear()}
            </div>
          </footer>
        </body>
      </NextIntlClientProvider>
    </html>
  );
}
