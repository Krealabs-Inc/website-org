import { Bricolage_Grotesque, Geist_Mono } from "next/font/google";

/*
 * Charte Pièces : une seule famille, Bricolage Grotesque (SIL OFL 1.1).
 * Elle porte les deux variables historiques (--font-switzer pour le texte,
 * --font-instrument-serif pour les mots mis en avant) : tout le CSS
 * existant passe à la nouvelle police sans réécriture. Geist Mono reste
 * réservé au code (blocs de code, démos d'éditeur).
 */
const bricolage = Bricolage_Grotesque({
  variable: "--font-switzer",
  subsets: ["latin"],
  axes: ["opsz"],
  display: "swap",
});

const bricolageAccent = Bricolage_Grotesque({
  variable: "--font-instrument-serif",
  subsets: ["latin"],
  axes: ["opsz"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
  // Code blocks only: not worth a preload on every page.
  preload: false,
});

/** Font CSS variables, applied on <html> by every root layout. */
export const fontVariables = `${bricolage.variable} ${bricolageAccent.variable} ${geistMono.variable}`;
