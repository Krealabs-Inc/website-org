/**
 * Design Tokens - Krealabs, charte Pièces v0.1 (palette Bocage)
 *
 * Source : krealabs-tokens.css (préfixe --kl-). Les vraies valeurs CSS vivent
 * dans app/(site)/globals.css ; ce fichier sert de référence TypeScript pour
 * les composants qui ont besoin des constantes (OG, e-mails, 3D).
 *
 * Principes :
 * - Angles vifs pour surfaces, cartes et champs ; pilule pour boutons et étiquettes
 * - Pas d'ombre décorative, pas de dégradé
 * - Colza et pommier ne portent jamais de texte sur lin
 */

export const tokens = {
  color: {
    bocage: '#173F31',
    colza: '#F4C21B',
    pommier: '#F2B8C6',
    lin: '#F7F6F2',
    nuit: '#111412',
    mousse: '#5E6660',
    bocageClair: '#2E6B53',
    prairie: '#DCE5D8',
    colzaPale: '#FCEFC2',
    blanc: '#FFFFFF',

    semantic: {
      success: '#1E7A46',
      warning: '#8A5A00',
      danger: '#B42318',
      info: '#1D5FA8',
    },
  },

  font: {
    sans: 'var(--font-switzer)', // Bricolage Grotesque (lib/fonts.ts)
    mono: 'var(--font-geist-mono)', // code uniquement
  },

  radius: {
    DEFAULT: '0',
    full: '999px',
  },

  spacing: {
    sectionY: 'clamp(4rem, 10vw, 8rem)',
    containerX: 'clamp(20px, 5vw, 80px)',
  },

  duration: {
    fast: '160ms',
    base: '240ms',
  },

  easing: {
    out: 'cubic-bezier(0.2, 0, 0, 1)',
  },
} as const

export type Tokens = typeof tokens
