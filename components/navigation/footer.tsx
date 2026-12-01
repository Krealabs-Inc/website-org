"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Logo } from "@/components/ui/logo";
import { motion, useInView, useScroll, useTransform } from "framer-motion";
import { ArrowUpRight, Github, Linkedin, Mail, MapPin, Phone } from "lucide-react";

import { Container } from "@/components/ui/container";
import { Eyebrow } from "@/components/ui/eyebrow";
import { NewsletterSignup } from "@/components/newsletter/newsletter-signup";

const nav = {
  services: [
    { name: "WordPress", href: "/services/wordpress" },
    { name: "Développement web", href: "/services/developpement-web" },
    { name: "Logiciel sur mesure", href: "/services/logiciel-sur-mesure" },
    { name: "Applications mobile", href: "/services/applications-mobile" },
    { name: "Design UI/UX", href: "/services/design-uiux" },
    { name: "Performance & SEO", href: "/services/performance-seo" },
  ],
  technologies: [
    { name: "Next.js", href: "/technologies/nextjs" },
    { name: "React Native", href: "/technologies/react-native" },
    { name: "TypeScript", href: "/technologies/typescript" },
    { name: "React", href: "/technologies/react" },
  ],
  agence: [
    { name: "Agence web Rouen", href: "/agence-web-rouen" },
    { name: "Agence web Normandie", href: "/agence-web-normandie" },
    { name: "Notre histoire", href: "/notre-histoire" },
    { name: "L'équipe", href: "/equipe" },
    { name: "Expertise & savoir-faire", href: "/expertise" },
    { name: "Réalisations", href: "/clients" },
    { name: "Blog & expertise", href: "/blog" },
    { name: "FAQ", href: "/faq" },
    { name: "Recrutement", href: "/recrutement" },
    { name: "Contact", href: "/contact" },
  ],
  legal: [
    { name: "Mentions légales", href: "/legal/mentions-legales" },
    { name: "Confidentialité", href: "/legal/politique-confidentialite" },
    { name: "CGV", href: "/legal/cgv" },
  ],
};

const social = [
  { name: "GitHub", href: "https://github.com/krealabs", icon: Github },
  {
    name: "LinkedIn",
    href: "https://linkedin.com/company/krealabs",
    icon: Linkedin,
  },
];

/**
 * Curtain-reveal footer (pattern inspiré du motion-footer easemize/21st.dev) :
 * le wrapper externe est en flow normal avec une hauteur de 100vh et un
 * clip-path rectangle. Le <footer> à l'intérieur est `position: fixed` au
 * bas du viewport mais ne s'affiche QUE dans les bounds du wrapper, grâce
 * au clip-path qui crée un nouveau contexte de clipping. Au scroll, la
 * page glisse "par-dessus" le footer fixe → effet de carte révélée.
 *
 * Animations : parallax du wordmark XXL. Charte Pièces : fond bocage
 * (classe dark = registre expressif), aucun halo ni scintillement en boucle.
 * Lenis (smooth scroll global) s'intègre nativement avec ce pattern.
 */
export function Footer() {
  const year = new Date().getFullYear();
  const wrapperRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: wrapperRef,
    offset: ["start end", "end end"],
  });

  const wordmarkY = useTransform(scrollYProgress, [0, 1], ["12vh", "0vh"]);
  const wordmarkScale = useTransform(scrollYProgress, [0, 1], [0.82, 1]);
  const wordmarkOpacity = useTransform(scrollYProgress, [0, 0.45], [0, 1]);

  // Le footer est fixed derrière toute la page sur desktop : sans pause,
  // l'aurora et les étoiles s'animent pendant tout le scroll alors qu'on
  // ne les voit qu'en bas de page.
  const inView = useInView(wrapperRef, { margin: "200px 0px" });

  // The reveal: the footer is pinned behind the page, one screen tall, and
  // uncovered as you scroll, so at the end only the footer is on screen.
  // It only works when the footer's content fits in the window (otherwise
  // its top is out of reach): measure the content, pin only if it fits.
  // Spare height is shared between the blocks (justify-between), so there
  // is no empty band.
  const footerRef = useRef<HTMLElement>(null);
  const [reveal, setReveal] = useState(false);
  useEffect(() => {
    const f = footerRef.current;
    if (!f) return;
    const check = () => {
      let content = 0;
      for (const el of Array.from(f.children) as HTMLElement[]) {
        const cs = getComputedStyle(el);
        if (cs.position !== "absolute" && cs.display !== "none") content += el.offsetHeight;
      }
      setReveal(window.innerWidth >= 768 && content <= window.innerHeight);
    };
    const ro = new ResizeObserver(check);
    for (const el of Array.from(f.children)) ro.observe(el);
    window.addEventListener("resize", check);
    check();
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", check);
    };
  }, []);

  return (
    <div
      ref={wrapperRef}
      className={`relative w-full ${reveal ? "h-screen" : ""}`}
      style={{ clipPath: "polygon(0 0, 100% 0, 100% 100%, 0 100%)" }}
    >
      <footer
        ref={footerRef}
        data-offscreen={inView ? undefined : ""}
        className={`dark flex w-full flex-col justify-between overflow-hidden bg-[var(--background)] text-[var(--foreground)] ${reveal ? "fixed bottom-0 left-0 right-0 h-screen" : "relative"}`}>
        {/* Grid mask - visible mobile mais plus discret */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 z-0"
          style={{
            backgroundSize: "64px 64px",
            backgroundImage:
              "linear-gradient(to right, color-mix(in oklch, var(--foreground) 3%, transparent) 1px, transparent 1px), linear-gradient(to bottom, color-mix(in oklch, var(--foreground) 3%, transparent) 1px, transparent 1px)",
            maskImage:
              "linear-gradient(to bottom, transparent, black 25%, black 75%, transparent)",
            WebkitMaskImage:
              "linear-gradient(to bottom, transparent, black 25%, black 75%, transparent)",
          }}
        />

        {/* Giant wordmark - desktop only (parallax + stroke + gradient clip).
            Caché sur mobile : pas de curtain reveal donc l'effet n'a pas
            de sens, et le 26vw écrasait/masquait le contenu lisible. */}
        <motion.div
          aria-hidden
          className="pointer-events-none absolute -bottom-[6vh] left-1/2 z-0 -translate-x-1/2 select-none whitespace-nowrap font-black tracking-[-0.05em] hidden md:block"
          style={{
            y: wordmarkY,
            scale: wordmarkScale,
            opacity: wordmarkOpacity,
            fontSize: "26vw",
            lineHeight: 0.75,
            color: "transparent",
            WebkitTextStroke:
              "1.5px color-mix(in oklch, var(--foreground) 14%, transparent)",
          }}
        >
          krealabs
        </motion.div>

        <MobileFooter year={year} />

        {/* Newsletter signup ribbon: one line, so the whole footer fits one screen */}
        <Container className="relative z-10 hidden md:block pt-10 lg:pt-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 md:gap-8 items-center pb-8 border-b border-[var(--border)]">
            <div className="lg:col-span-5">
              <Eyebrow dot className="mb-3">Newsletter</Eyebrow>
              <h3 className="text-h3">
                1 mail par mois,{" "}
                <em>zéro spam</em>.
              </h3>
            </div>
            <div className="lg:col-span-7">
              <NewsletterSignup source="footer" variant="compact" />
              <p className="text-caption mt-3">
                Articles, retours d&apos;expérience et études de cas. Désinscription
                en un clic, données conformes RGPD.
              </p>
            </div>
          </div>
        </Container>

        {/* Main content - brand + link columns */}
        <Container className="relative z-10 hidden md:flex flex-col">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 py-10 lg:py-12">
            {/* Brand block */}
            <div className="lg:col-span-5 space-y-6">
              <Link
                href="/"
                className="inline-flex items-center"
                aria-label="Krealabs - Accueil"
              >
                <Logo className="h-9 w-auto" />
              </Link>

              <p className="text-body-sm text-[var(--muted-foreground)] max-w-sm">
                Agence web et éditeur de logiciels à{" "}
                <strong className="text-[var(--foreground)] font-medium">
                  Rouen
                </strong>
                , pour les entreprises de Normandie et de toute la France.
              </p>

              {/* Our own products, side by side */}
              <div className="grid grid-cols-2 gap-6">
                <Link
                  href="/studio"
                  className="group block compact-note !py-4 hover:border-[var(--border-strong)] transition-colors"
                >
                  <span className="text-caption text-[var(--accent)]">Outil gratuit</span>
                  <span className="mt-1 flex items-center gap-2 text-h4 text-[var(--foreground)]">
                    KreaStudio
                    <ArrowUpRight className="size-4 text-[var(--muted-foreground)] group-hover:text-[var(--foreground)] transition-colors" />
                  </span>
                  <span className="mt-1 block text-body-sm text-[var(--muted-foreground)]">
                    La maquette de votre site en quelques minutes.
                  </span>
                </Link>
                <a
                  href="https://kreia.krealabs.fr"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group block compact-note !py-4 hover:border-[var(--border-strong)] transition-colors"
                >
                  <span className="text-caption text-[var(--accent)]">Offre dédiée</span>
                  <span className="mt-1 flex items-center gap-2 text-h4 text-[var(--foreground)]">
                    KréIA
                    <ArrowUpRight className="size-4 text-[var(--muted-foreground)] group-hover:text-[var(--foreground)] transition-colors" />
                  </span>
                  <span className="mt-1 block text-body-sm text-[var(--muted-foreground)]">
                    IA locale pour cabinets d&apos;avocats et d&apos;expertise comptable.
                  </span>
                </a>
              </div>

              {/* Address (local SEO), contact and social on one line */}
              <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
                <address className="not-italic contents">
                  <span className="flex items-center gap-2 text-body-sm text-[var(--muted-foreground)]">
                    <MapPin className="size-4 text-[var(--accent)] shrink-0" />
                    <span>
                      <span className="text-[var(--foreground)] font-medium">Krealabs</span>, Rouen
                    </span>
                  </span>
                  <a
                    href="mailto:contact@krealabs.fr"
                    className="flex w-fit items-center gap-2 text-body-sm text-[var(--muted-foreground)] hover:text-[var(--foreground)] transition-colors"
                  >
                    <Mail className="size-4 text-[var(--accent)]" />
                    contact@krealabs.fr
                  </a>
                  <a
                    href="tel:+33781758188"
                    className="flex w-fit items-center gap-2 text-body-sm text-[var(--muted-foreground)] hover:text-[var(--foreground)] transition-colors"
                  >
                    <Phone className="size-4 text-[var(--accent)]" />
                    07 81 75 81 88
                  </a>
                </address>
                <div className="flex items-center gap-2">
                  {social.map((s) => (
                    <a
                      key={s.name}
                      href={s.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={s.name}
                      className="size-9 studio-panel hover:bg-[var(--surface-hover)] hover:border-[var(--border-strong)] flex items-center justify-center text-[var(--muted-foreground)] hover:text-[var(--foreground)] transition-colors"
                    >
                      <s.icon className="size-4" />
                    </a>
                  ))}
                </div>
              </div>
            </div>

            {/* Link columns */}
            <div className="lg:col-span-7 grid grid-cols-2 md:grid-cols-3 gap-6 sm:gap-8 md:gap-10">
              <div className="space-y-4">
                <Eyebrow>Services</Eyebrow>
                <ul className="space-y-2">
                  {nav.services.map((l) => (
                    <li key={l.name}>
                      <Link
                        href={l.href}
                        className="text-body-sm text-[var(--muted-foreground)] hover:text-[var(--foreground)] transition-colors"
                      >
                        {l.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="space-y-4">
                <Eyebrow>Technologies</Eyebrow>
                <ul className="space-y-2">
                  {nav.technologies.map((l) => (
                    <li key={l.name}>
                      <Link
                        href={l.href}
                        className="text-body-sm text-[var(--muted-foreground)] hover:text-[var(--foreground)] transition-colors"
                      >
                        {l.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="space-y-4">
                <Eyebrow>Agence</Eyebrow>
                <ul className="space-y-2">
                  {nav.agence.map((l) => (
                    <li key={l.name}>
                      <Link
                        href={l.href}
                        className="text-body-sm text-[var(--muted-foreground)] hover:text-[var(--foreground)] transition-colors"
                      >
                        {l.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </Container>

        {/* Bottom bar */}
        <div className="relative z-10 hidden md:block border-t border-[var(--border)]">
          <Container>
            <div className="py-4 flex flex-col md:flex-row items-start md:items-center justify-between gap-3 md:gap-4">
              {/* The floating search button (search-modal: fixed, left 24px, 48px wide)
                  sits on this line until the container clears it, around 1400px. */}
              <p className="text-caption max-[1400px]:pl-14">
                © {year} Krealabs · Tous droits réservés · Rouen, France ·{" "}
                <span className="text-[var(--muted-foreground)]">
                  Disponible{" "}
                  <time itemProp="openingHours" dateTime="Mo-Fr 09:00-18:00">
                    lun-ven 9h-18h
                  </time>
                </span>
              </p>
              <ul className="flex flex-wrap items-center gap-x-4 sm:gap-x-6 gap-y-2">
                {nav.legal.map((l) => (
                  <li key={l.name}>
                    <Link
                      href={l.href}
                      className="text-caption hover:text-[var(--foreground)] transition-colors"
                    >
                      {l.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </Container>
        </div>
      </footer>
    </div>
  );
}

/**
 * Phone footer: contact first with large tap targets, the link groups as
 * collapsible sections, then KréIA, a one-line newsletter and the legal
 * line. The desktop footer above is unchanged.
 */
function MobileFooter({ year }: { year: number }) {
  const groups = [
    { title: "Services", links: nav.services },
    { title: "Technologies", links: nav.technologies },
    { title: "Agence", links: nav.agence },
  ];
  return (
    <div className="relative z-10 md:hidden">
      <Container className="pt-14 pb-8">
        <p className="mfoot-title">
          Un projet ? <em>Parlons-en.</em>
        </p>
        <div className="mfoot-contact">
          <a href="mailto:contact@krealabs.fr">
            <Mail className="size-5" />
            <span>contact@krealabs.fr</span>
            <ArrowUpRight className="size-4 ml-auto" />
          </a>
          <a href="tel:+33781758188">
            <Phone className="size-5" />
            <span>07 81 75 81 88</span>
            <span className="ml-auto text-caption">lun–ven 9h–18h</span>
          </a>
          <Link href="/contact" className="is-primary">
            <span>Parler de mon projet</span>
            <ArrowUpRight className="size-4 ml-auto" />
          </Link>
        </div>

        <nav className="mfoot-groups" aria-label="Plan du site">
          {groups.map((g) => (
            <details key={g.title}>
              <summary>
                {g.title}
                <span aria-hidden>+</span>
              </summary>
              <ul>
                {g.links.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href}>{l.name}</Link>
                  </li>
                ))}
              </ul>
            </details>
          ))}
        </nav>

        <Link href="/studio" className="mfoot-kreia">
          <span>
            <span className="block font-semibold">KreaStudio</span>
            <span className="block text-body-sm text-[var(--muted-foreground)]">Une maquette gratuite de votre site en quelques minutes</span>
          </span>
          <ArrowUpRight className="size-4 ml-auto shrink-0" />
        </Link>

        <a href="https://kreia.krealabs.fr" target="_blank" rel="noopener noreferrer" className="mfoot-kreia">
          <span className="kreia-spark" aria-hidden />
          <span>
            <span className="block font-semibold">KréIA</span>
            <span className="block text-body-sm text-[var(--muted-foreground)]">IA locale pour cabinets comptables et d’avocats</span>
          </span>
          <ArrowUpRight className="size-4 ml-auto shrink-0" />
          <span className="sr-only"> (nouvel onglet)</span>
        </a>

        <div className="mfoot-news">
          <p className="font-medium">
            1 mail par mois, <em>zéro spam</em>.
          </p>
          <NewsletterSignup source="footer-mobile" variant="compact" />
        </div>

        <div className="mfoot-bottom">
          <div className="flex items-center justify-between">
            <Link href="/" aria-label="Krealabs - Accueil">
              <Logo className="h-7 w-auto" />
            </Link>
            <div className="flex gap-2">
              {social.map((s) => (
                <a key={s.name} href={s.href} target="_blank" rel="noopener noreferrer" aria-label={`${s.name} (nouvel onglet)`} className="mfoot-social">
                  <s.icon className="size-5" />
                </a>
              ))}
            </div>
          </div>
          <ul className="mt-6 flex flex-wrap gap-x-5 gap-y-2">
            {nav.legal.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="text-caption">{l.name}</Link>
              </li>
            ))}
          </ul>
          <p className="text-caption mt-3">© {year} Krealabs · Rouen, Normandie</p>
        </div>
      </Container>
    </div>
  );
}
