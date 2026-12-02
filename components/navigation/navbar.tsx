"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Logo } from "@/components/ui/logo";
import { usePathname } from "next/navigation";
import { Menu, X, ArrowRight, ArrowUpRight, PanelsTopLeft, Search } from "lucide-react";

import { openSearch } from "@/components/search/open-search";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { cn } from "@/lib/utils";

/**
 * Offre verticale hébergée sur un sous-domaine : les cabinets soumis au secret
 * professionnel n'ont pas les mêmes questions qu'un client d'agence, et ne
 * doivent pas atterrir sur une page de services généralistes.
 */
const KREIA_URL = "https://kreia.krealabs.fr";

/** Four links, then « Démarrer un projet ». */
const navItems = [
  { name: "Services", href: "/services" },
  { name: "Réalisations", href: "/clients" },
  { name: "Expertise", href: "/expertise" },
  { name: "Équipe", href: "/equipe" },
];

/** Blog, FAQ, KreaStudio and KréIA stay one tap away in the mobile menu and the footer. */
const mobileOnlyItems = [
  { name: "Blog", href: "/blog" },
  { name: "FAQ", href: "/faq" },
];

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  // Shrinks and turns opaque once the page has scrolled.
  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 24);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [pathname]);

  return (
    <>
      <header
        className={cn(
          "fixed top-0 inset-x-0 z-50 border-b transition-[background-color,border-color] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]",
          isScrolled || isMobileMenuOpen
            ? "bg-[var(--kl-ivoire)] border-[var(--border-strong)]"
            : "bg-transparent border-transparent",
        )}
      >
        <Container>
          <div className={cn("flex items-center justify-between transition-[height] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]", isScrolled ? "h-16" : "h-20 lg:h-24")}>
            {/* Logo */}
            <Link
              href="/"
              className="group flex shrink-0 items-center -ml-1 px-1 py-1"
              aria-label="Krealabs - Accueil"
            >
              <Logo className="h-7 md:h-8 w-auto transition-opacity group-hover:opacity-80" />
            </Link>

            {/* Desktop nav */}
            <nav className="hidden lg:flex items-center gap-0 xl:gap-1">
              {navItems.map((item) => {
                const active =
                  pathname === item.href ||
                  (item.href !== "/" && pathname.startsWith(item.href));
                return (
                  <Link
                    key={item.name}
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "nav-link mx-3 xl:mx-4 py-2 text-[17px] font-semibold text-[var(--foreground)]",
                      active && "is-active",
                    )}
                  >
                    {item.name}
                  </Link>
                );
              })}
            </nav>

            {/* Right cluster */}
            <div className="hidden lg:flex items-center gap-3 xl:gap-4">
              <button
                type="button"
                onClick={openSearch}
                className="size-11 inline-flex items-center justify-center text-[var(--foreground)] hover:bg-[var(--accent-subtle)] transition-colors"
                aria-label="Rechercher (⌘K)"
              >
                <Search className="size-5" aria-hidden />
              </button>
              <Button size="md" asChild>
                <Link href="/contact">
                  Démarrer un projet
                  <ArrowRight aria-hidden />
                </Link>
              </Button>
            </div>

            {/* Mobile cluster */}
            <div className="flex lg:hidden items-center gap-2">
              <button
                type="button"
                onClick={openSearch}
                className="size-11 inline-flex items-center justify-center text-[var(--foreground)]"
                aria-label="Rechercher"
              >
                <Search className="size-5" aria-hidden />
              </button>
              <button
                type="button"
                onClick={() => setIsMobileMenuOpen((v) => !v)}
                className="size-11 rounded-[2px] border-2 border-[var(--foreground)] hover:bg-[var(--accent-subtle)] flex items-center justify-center transition-colors"
                aria-label={isMobileMenuOpen ? "Fermer le menu" : "Ouvrir le menu"}
                aria-expanded={isMobileMenuOpen}
              >
                {isMobileMenuOpen ? (
                  <X className="size-4 text-[var(--foreground)]" />
                ) : (
                  <Menu className="size-4 text-[var(--foreground)]" />
                )}
              </button>
            </div>
          </div>
        </Container>
      </header>

      {/* Mobile sheet - CSS-only transitions (pas de framer-motion) */}
      <div
        id="mobile-menu"
        aria-hidden={!isMobileMenuOpen}
        className={cn(
          "fixed inset-0 z-40 lg:hidden bg-[var(--kl-ivoire)] pt-24 overflow-y-auto",
          "transition-[opacity,visibility] duration-200 ease-out",
          // invisible et pas seulement opacity-0 : fermé, le backdrop-blur
          // plein écran restait calculé à chaque frame de scroll, et ses
          // liens restaient atteignables au clavier.
          isMobileMenuOpen
            ? "visible opacity-100 pointer-events-auto"
            : "invisible opacity-0 pointer-events-none",
        )}
      >
        <Container>
          <nav
            className={cn(
              "flex flex-col gap-1 transition-transform duration-300 ease-out",
              isMobileMenuOpen ? "translate-y-0" : "-translate-y-2",
            )}
          >
            {[...navItems, ...mobileOnlyItems].map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className="flex items-center justify-between py-4 border-b border-[var(--border)] text-h3 text-[var(--foreground)] hover:text-[var(--accent)] transition-colors"
              >
                {item.name}
                <ArrowUpRight className="size-5 text-[var(--subtle-foreground)]" />
              </Link>
            ))}
            <Link href="/studio" className="kreia-card">
              <span>
                <span className="inline-flex items-center gap-2">
                  <PanelsTopLeft className="size-5 text-[var(--accent)]" aria-hidden />
                  Maquette gratuite
                </span>
                <span className="block text-body-sm text-[var(--muted-foreground)] font-normal">
                  Décrivez votre projet, voyez votre site en quelques minutes
                </span>
              </span>
              <ArrowUpRight className="size-5 text-[var(--accent)]" />
            </Link>
            <a
              href={KREIA_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="kreia-card"
            >
              <span>
                <span className="inline-flex items-center gap-2">
                  <span className="kreia-spark" aria-hidden />
                  KréIA
                </span>
                <span className="block text-body-sm text-[var(--muted-foreground)] font-normal">
                  IA locale pour cabinets d&apos;expertise comptable et
                  d&apos;avocats
                </span>
              </span>
              <ArrowUpRight className="size-5 text-[var(--accent)]" />
              <span className="sr-only"> (nouvel onglet)</span>
            </a>
            <div className="pt-6">
              <Button size="lg" className="w-full" asChild>
                <Link href="/contact">
                  Démarrer un projet
                  <ArrowRight />
                </Link>
              </Button>
            </div>
          </nav>
        </Container>
      </div>
    </>
  );
}
