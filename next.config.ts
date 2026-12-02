import type { NextConfig } from "next";
import bundleAnalyzer from "@next/bundle-analyzer";

// Bundle analyzer : activé via `ANALYZE=true npm run build`.
// Génère .next/analyze/client.html + .next/analyze/server.html
// pour visualiser le poids des dépendances et identifier les
// candidats à du code-splitting / lazy-load.
const withBundleAnalyzer = bundleAnalyzer({
  enabled: process.env.ANALYZE === "true",
});

// Politique CSP. Par défaut envoyée en `Content-Security-Policy-Report-Only`
// (observation, aucun blocage). Pour passer en mode bloquant, setter la var
// d'env `CSP_ENFORCE=true` sur Vercel - pas besoin de redeploy de code.
//
// Avant d'enforcer :
//   1. Vérifier que les reports CSP sont silencieux (DevTools console + reports envoyés)
//   2. Tester /, /contact (form submit), /blog (images Unsplash), /admin (auth)
//   3. Tester en navigation privée sans extensions
const csp = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline' 'unsafe-eval' https://va.vercel-scripts.com https://vercel.live",
  "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
  "font-src 'self' https://fonts.gstatic.com data:",
  "img-src 'self' data: blob: https:",
  "connect-src 'self' https://api.resend.com https://va.vercel-scripts.com https://vitals.vercel-insights.com https://vercel.live wss:",
  "frame-src 'self' https://vercel.live https://www.google.com https://maps.google.com",
  "frame-ancestors 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "upgrade-insecure-requests",
].join("; ");

const CSP_ENFORCED = process.env.CSP_ENFORCE === "true";
const cspHeaderKey = CSP_ENFORCED
  ? "Content-Security-Policy"
  : "Content-Security-Policy-Report-Only";

const securityHeaders = [
  // Force HTTPS pour 2 ans, includeSubDomains, preload
  // Pour la liste preload : soumettre sur https://hstspreload.org après mise en prod
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
  // Empêche MIME-sniffing
  { key: "X-Content-Type-Options", value: "nosniff" },
  // Empêche iframe (clickjacking)
  { key: "X-Frame-Options", value: "DENY" },
  // Referrer minimal en cross-origin
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  // Désactive APIs sensibles non utilisées
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), interest-cohort=()" },
  // CSP : header name piloté par `CSP_ENFORCE` (env Vercel).
  // - CSP_ENFORCE non set / false → Content-Security-Policy-Report-Only (observation)
  // - CSP_ENFORCE=true            → Content-Security-Policy (bloquant)
  { key: cspHeaderKey, value: csp },
  // Cross-Origin Opener Policy : isole les BrowsingContext (anti-spectre)
  // same-origin-allow-popups conserve les popups d'auth tiers (Stripe, Google).
  { key: "Cross-Origin-Opener-Policy", value: "same-origin-allow-popups" },
];

const nextConfig: NextConfig = {
  // Self-contained server bundle for the Docker image (Coolify).
  output: "standalone",
  poweredByHeader: false,
  compress: true,
  images: {
    formats: ["image/avif", "image/webp"],
    minimumCacheTTL: 60 * 60 * 24 * 30, // 30 jours
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'me7aitdbxq.ufs.sh',
      },
      {
        protocol: 'https',
        hostname: 'logo.clearbit.com',
      },
      {
        protocol: 'https',
        hostname: 'assets.vercel.com',
      },
      {
        protocol: 'https',
        hostname: 'github.githubassets.com',
      },
      {
        protocol: 'https',
        hostname: 'images.ctfassets.net',
      },
      {
        protocol: 'https',
        hostname: 'upload.wikimedia.org',
      },
      {
        protocol: 'https',
        hostname: 'cdn.sanity.io',
      },
      {
        protocol: 'https',
        hostname: 'a.slack-edge.com',
      },
      {
        protocol: 'https',
        hostname: 'avatars.githubusercontent.com',
      },
      {
        // Files uploaded in Directus
        protocol: 'https',
        hostname: 'cms.krealabs.fr',
      },
    ],
  },
  experimental: {
    // The root layout lives in the (site) route group: a 404 for unmatched URLs.
    globalNotFound: true,
    // CSS arrives inside the HTML: no render-blocking stylesheet requests
    // (first paint and LCP, most visible on phones).
    inlineCss: true,
  },
  async redirects() {
    return [
      // The content admin moved to Directus
      { source: '/cms', destination: 'https://cms.krealabs.fr/admin', permanent: false },
      { source: '/cms/:path*', destination: 'https://cms.krealabs.fr/admin', permanent: false },
      // Anciennes URLs e-commerce → /contact (SEO conservation)
      { source: '/pricing', destination: '/contact?type=devis', permanent: true },
      { source: '/cart', destination: '/contact', permanent: true },
      { source: '/checkout', destination: '/contact', permanent: true },
      { source: '/checkout/:path*', destination: '/contact', permanent: true },
      { source: '/products', destination: '/services', permanent: true },
      { source: '/products/:slug', destination: '/services', permanent: true },
    ];
  },
  async headers() {
    return [
      {
        // Headers de sécurité appliqués à toutes les routes
        source: "/:path*",
        headers: securityHeaders,
      },
      {
        // Cache long pour les fonts (1 an, immutable)
        source: "/fonts/:path*",
        headers: [
          { key: "Cache-Control", value: "public, max-age=31536000, immutable" },
        ],
      },
    ];
  },
};

export default withBundleAnalyzer(nextConfig);
