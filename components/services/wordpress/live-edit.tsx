"use client";

import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "motion/react";

import { cn } from "@/lib/utils";

const STEPS = [
  { menu: "Pages", title: "Vous changez un texte", text: "Un nouveau titre sur votre page d’accueil, en quelques secondes." },
  { menu: "Médias", title: "Vous ajoutez une photo", text: "Vous la choisissez dans votre médiathèque, elle s’affiche à la bonne taille." },
  { menu: "Produits", title: "Vous publiez un produit", text: "Un nom, un prix, une photo : il rejoint votre boutique." },
  { menu: "Articles", title: "Vous publiez une actualité", text: "Horaires, nouveauté, fermeture : vos clients sont prévenus." },
];
const MENU = ["Tableau de bord", "Pages", "Articles", "Produits", "Médias"];
const OLD_TITLE = "Bienvenue";
const NEW_TITLE = "Ouvert le dimanche matin";
const SWATCHES = ["#173F31", "#F4C21B", "#F2B8C6", "#2E6B53", "#DCE5D8", "#111412"];

function Admin({ step, local }: { step: number; local: number }) {
  const typed = step > 0 ? NEW_TITLE : NEW_TITLE.slice(0, Math.round(NEW_TITLE.length * Math.min(1, local / 0.7)));
  const pressed = local > 0.7;
  return (
    <div className="wp-pane">
      <div className="wp-admin">
        <nav className="wp-admin-menu" aria-hidden>
          {MENU.map((m) => (
            <span key={m} className={cn(m === STEPS[step].menu && "is-active")}>
              {m}
            </span>
          ))}
        </nav>
        <div className="wp-admin-main">
          {step === 0 && (
            <>
              <p className="text-caption">Pages › Accueil</p>
              <label className="wp-field">
                <span>Titre</span>
                <span className="wp-input">
                  {local < 0.05 ? OLD_TITLE : typed}
                  <span className="wp-editor-caret is-typing" />
                </span>
              </label>
              <span className={cn("wp-button", pressed && "is-pressed")}>{pressed ? "Mis à jour ✓" : "Mettre à jour"}</span>
            </>
          )}
          {step === 1 && (
            <>
              <p className="text-caption">Médias › Médiathèque</p>
              <div className="wp-media-grid">
                {SWATCHES.map((c, i) => (
                  <span key={c} className={cn("wp-media-tile", i === 2 && local > 0.3 && "is-selected")} style={{ background: c }} />
                ))}
              </div>
              <span className={cn("wp-button", pressed && "is-pressed")}>{pressed ? "Insérée ✓" : "Insérer dans la page"}</span>
            </>
          )}
          {step === 2 && (
            <>
              <p className="text-caption">Produits › Ajouter</p>
              <label className="wp-field">
                <span>Nom</span>
                <span className="wp-input">{local > 0.15 ? "Coffret découverte" : ""}</span>
              </label>
              <label className="wp-field">
                <span>Prix</span>
                <span className="wp-input">{local > 0.4 ? "24 €" : ""}</span>
              </label>
              <span className={cn("wp-button", pressed && "is-pressed")}>{pressed ? "Publié ✓" : "Publier"}</span>
            </>
          )}
          {step === 3 && (
            <>
              <p className="text-caption">Articles › Nouvel article</p>
              <label className="wp-field">
                <span>Titre</span>
                <span className="wp-input">{local > 0.15 ? "Nos horaires d’été" : ""}</span>
              </label>
              <div className="space-y-2">
                {[90, 70].map((w) => (
                  <span key={w} className="wp-editor-line" style={{ width: `${w}%`, opacity: local > 0.35 ? 1 : 0 }} />
                ))}
              </div>
              <span className={cn("wp-button", pressed && "is-pressed")}>{pressed ? "Publié ✓" : "Publier"}</span>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

function Preview({ step, local }: { step: number; local: number }) {
  const done = (s: number) => step > s || (step === s && local > 0.7);
  const title = done(0) ? NEW_TITLE : OLD_TITLE;
  return (
    <div className="wp-pane">
      <div className="wp-site">
        <div className="wp-site-bar">
          <span className="font-[family-name:var(--font-geist-mono)] text-xs text-[var(--muted-foreground)]">votre-site.fr</span>
        </div>
        <div className="wp-site-body">
          <p className="text-caption">Votre entreprise</p>
          <p className={cn("wp-site-title", done(0) && step === 0 && "is-fresh")}>{title}</p>
          <div className={cn("wp-site-photo", done(1) && "has-photo", step === 1 && done(1) && "is-fresh")}>
            {!done(1) && <span className="text-caption">Aucune image</span>}
          </div>
          <div className="wp-site-products">
            {["Carte cadeau", "Atelier du samedi"].map((p) => (
              <span key={p} className="wp-site-product">
                <span className="wp-site-product-img" />
                {p}
              </span>
            ))}
            {done(2) && (
              <span className={cn("wp-site-product", step === 2 && "is-fresh")}>
                <span className="wp-site-product-img" style={{ background: SWATCHES[0] }} />
                Coffret découverte · 24 €
              </span>
            )}
          </div>
          <div className="wp-site-news">
            {done(3) && (
              <p className={cn(step === 3 && "is-fresh")}>
                <span className="wp-site-badge">Nouveau</span> Nos horaires d’été
              </p>
            )}
            <p>Retour sur notre atelier de printemps</p>
          </div>
        </div>
      </div>
    </div>
  );
}

/** Duration of one edit, played when its step is chosen. */
const PLAY_MS = 1800;

/**
 * The WordPress signature section: the admin on the left, the site on the
 * right. Choosing one of four everyday edits plays it in the admin and the
 * site follows; they play one after the other the first time the section
 * comes into view. Nothing is pinned. Reduced motion: each edit shows done.
 */
export function LiveEdit({ n = "02" }: { n?: string }) {
  const reduced = useReducedMotion() ?? false;
  const ref = useRef<HTMLElement>(null);
  const [state, setState] = useState({ step: 0, local: 0 });
  const [auto, setAuto] = useState(true);
  const [started, setStarted] = useState(false);
  // Bumped on each choice, so choosing the current step again replays it.
  const [run, setRun] = useState(0);

  // Start the first time the section is well in view.
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        setStarted(true);
        io.disconnect();
      },
      { threshold: 0.4 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // Play the current step from 0 to 1, then (in auto mode) the next one.
  useEffect(() => {
    if (!started || reduced) return;
    let raf = 0;
    let next = 0;
    const t0 = performance.now();
    const tick = (now: number) => {
      const local = Math.min(1, (now - t0) / PLAY_MS);
      setState((s) => ({ step: s.step, local }));
      if (local < 1) raf = requestAnimationFrame(tick);
      else if (auto && state.step < STEPS.length - 1) {
        next = window.setTimeout(() => setState({ step: state.step + 1, local: 0 }), 900);
      }
    };
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      window.clearTimeout(next);
    };
  }, [started, state.step, auto, reduced, run]);

  const choose = (i: number) => {
    setAuto(false);
    setStarted(true);
    setRun((r) => r + 1);
    setState({ step: i, local: 0 });
  };

  return (
    <section ref={ref} className="kp-section kp-prairie" aria-labelledby="live-edit-title">
      <div className="kp-wrap kp-grid gap-y-12">
        <div className="col-span-12 lg:col-span-4">
          <p className="kp-label">
            <span>{n}</span>
            <span aria-hidden>—</span>
            <span>À vous la main</span>
          </p>
          <h2 id="live-edit-title" className="kp-h2 mt-8">
            Vous modifiez, votre site suit.
          </h2>
          <ol className="kps-steps-nav mt-12">
            {STEPS.map((s, i) => (
              <li key={s.title}>
                <button type="button" aria-pressed={i === state.step} onClick={() => choose(i)}>
                  <span className="kp-label pt-1">0{i + 1}</span>
                  <span className="kp-h3 !text-[clamp(20px,1.7vw,26px)]">{s.title}</span>
                  <span className="kp-body col-start-2 !text-[17px]">{s.text}</span>
                </button>
              </li>
            ))}
          </ol>
        </div>
        <div className="col-span-12 grid gap-4 md:grid-cols-2 lg:col-span-8" aria-hidden>
          <Admin step={state.step} local={reduced ? 1 : state.local} />
          <Preview step={state.step} local={reduced ? 1 : state.local} />
        </div>
      </div>
    </section>
  );
}
