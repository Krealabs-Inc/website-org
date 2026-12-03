import type { Metadata, Viewport } from "next";
import "./globals.css";
import { fontVariables } from "@/lib/fonts";
import { ThemeProvider } from "@/components/providers/theme-provider";
import { Navbar } from "@/components/navigation/navbar";
import { Footer } from "@/components/navigation/footer";
import { LazyToaster } from "@/components/providers/lazy-toaster";
import { WebSiteSchema } from "@/components/seo/website-schema";
import { ScrollProvider } from "@/components/animations/scroll-provider";
import { CookieConsent } from "@/components/legal/cookie-consent";
import { SearchLauncher } from "@/components/search/search-launcher";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#F7F6F2" },
    { media: "(prefers-color-scheme: dark)", color: "#173F31" },
  ],
  colorScheme: "light",
};

export const metadata: Metadata = {
  metadataBase: new URL('https://krealabs.fr'),

  title: {
    // The searched words first (« agence web à Rouen »), the brand last.
    default: 'Agence web à Rouen : sites, apps et logiciels · Krealabs',
    template: '%s · Krealabs',
  },

  description: 'Agence web à Rouen : sites internet, applications mobiles et logiciels sur mesure pour les entreprises de Normandie. Devis gratuit, réponse sous 24 h.',


  authors: [{ name: 'Krealabs', url: 'https://krealabs.fr' }],
  creator: 'Krealabs',
  publisher: 'Krealabs',

  formatDetection: {
    telephone: false,
    email: false,
    address: false,
  },

  icons: {
    // app/favicon.ico est auto-détecté par Next.js - pas besoin de le redéclarer
    icon: [
      { url: '/favicon-16x16.png', sizes: '16x16', type: 'image/png' },
      { url: '/favicon-32x32.png', sizes: '32x32', type: 'image/png' },
      // Google ne retient que les icônes d'au moins 48 px (multiples de 48).
      { url: '/android-chrome-192x192.png', sizes: '192x192', type: 'image/png' },
      { url: '/android-chrome-512x512.png', sizes: '512x512', type: 'image/png' },
    ],
    apple: [
      { url: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' },
    ],
  },

  manifest: '/site.webmanifest',

  openGraph: {
    type: 'website',
    locale: 'fr_FR',
    url: 'https://krealabs.fr',
    title: 'Krealabs - Agence web à Rouen',
    description: 'Un site qui vous amène des clients, des outils qui vous font gagner du temps. Agence web à Rouen, partout en France.',
    siteName: 'Krealabs',
  },

  // Pas de title/description ici : chaque page porte les siens en
  // openGraph, et X les reprend quand twitter:title est absent.
  twitter: {
    card: 'summary_large_image',
    creator: '@krealabs_',
    site: '@krealabs_',
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },

  // Vérification GSC via DNS TXT record (méthode choisie).
  // Si tu ajoutes une 2ème méthode meta-tag pour Bing/Yandex,
  // décommente et remplis ci-dessous :
  // verification: {
  //   google: 'xxxxx',
  //   bing: 'xxxxx',
  //   yandex: 'xxxxx',
  // },

  alternates: {
    canonical: 'https://krealabs.fr',
    languages: {
      'fr-FR': 'https://krealabs.fr',
      'x-default': 'https://krealabs.fr',
    },
  },

  category: 'technology',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="fr"
      suppressHydrationWarning
      className={fontVariables}
    >
      <body className="antialiased font-sans">
        {/* Skip-to-content : accessibilité clavier (WCAG 2.4.1) */}
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:px-4 focus:py-2 focus:rounded-[var(--radius)] focus:bg-[var(--accent)] focus:text-[var(--accent-foreground)] focus:font-medium focus:shadow-lg"
        >
          Aller au contenu principal
        </a>
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          forcedTheme="light"
          storageKey="kl-theme"
          enableSystem={false}
        >
          <ScrollProvider>
            <WebSiteSchema />
            <Navbar />
            <div id="main-content">{children}</div>
            <Footer />
            <LazyToaster />
            <CookieConsent />
            <SearchLauncher />
          </ScrollProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
