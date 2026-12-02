"use client";

import { useState, type ReactNode } from "react";

import { cn } from "@/lib/utils";

interface Feature {
  title: string;
  description: string;
}

/* One screen per feature. Fictional app content, drawn in DOM. */
function Screen({ index }: { index: number }) {
  switch (index) {
    case 0:
      return (
        <div className="ph-screen">
          <p className="ph-time">9:41</p>
          <p className="ph-app-title">Votre app</p>
          <div className="ph-grid">
            {["Commander", "Réserver", "Mon compte", "Fidélité", "Boutique", "Contact"].map((a) => (
              <span key={a} className="ph-tile">{a}</span>
            ))}
          </div>
        </div>
      );
    case 1:
      return (
        <div className="ph-screen ph-lock">
          <p className="ph-lock-time">9:41</p>
          <div className="ph-notif">
            <span className="ph-notif-icon" />
            <div>
              <p className="ph-notif-title">Votre commande est prête</p>
              <p className="ph-notif-text">Passez la récupérer quand vous voulez.</p>
            </div>
          </div>
        </div>
      );
    case 2:
      return (
        <div className="ph-screen">
          <span className="ph-pill">Hors connexion</span>
          <p className="ph-app-title">Vos commandes</p>
          {["Commande n°12", "Commande n°11", "Commande n°10"].map((c) => (
            <span key={c} className="ph-row">{c}</span>
          ))}
          <p className="ph-hint">Synchronisation dès le retour du réseau</p>
        </div>
      );
    case 3:
      return (
        <div className="ph-screen ph-center">
          <span className="ph-faceid" />
          <p className="ph-app-title">Connexion réussie</p>
          <p className="ph-hint">Face ID · en un regard</p>
        </div>
      );
    case 4:
      return (
        <div className="ph-screen">
          <div className="ph-store">
            <span className="ph-store-icon" />
            <div>
              <p className="ph-app-title !mt-0">Votre app</p>
              <p className="ph-hint !mt-1">App Store · Google Play</p>
            </div>
          </div>
          <span className="ph-store-cta">Obtenir</span>
          <div className="ph-shots">
            <span />
            <span />
            <span />
          </div>
        </div>
      );
    default:
      return (
        <div className="ph-screen ph-center">
          <span className="ph-progress"><span /></span>
          <p className="ph-app-title">Mise à jour installée ✓</p>
          <p className="ph-hint">Sans repasser par les stores</p>
        </div>
      );
  }
}

/**
 * Mobile apps signature: a phone whose display shows the chosen feature;
 * the features as numbered lines beside it (pointer, focus or tap picks
 * one). Nothing pinned, the same on every screen size.
 */
export function PhoneScroll({ n = "02", label, heading, features }: { n?: string; label: string; heading: ReactNode; features: Feature[] }) {
  const [active, setActive] = useState(0);
  return (
    <section className="kp-section kp-prairie" aria-labelledby="phone-title">
      <div className="kp-wrap">
        <div className="kp-grid mb-[clamp(48px,6vw,96px)] gap-y-6">
          <p className="kp-label col-span-12 lg:col-span-3 lg:pt-4">
            <span>{n}</span>
            <span aria-hidden>—</span>
            <span>{label}</span>
          </p>
          <div className="col-span-12 lg:col-span-9">{heading}</div>
        </div>
        <div className="kp-grid items-center gap-y-12">
          <div className="col-span-12 flex justify-center md:col-span-5 lg:col-span-4" aria-hidden>
            <div className="ph-device">
              <div key={active} className="ph-swap">
                <Screen index={active} />
              </div>
            </div>
          </div>
          <ol className="kps-phone-list col-span-12 md:col-span-7 lg:col-span-7 lg:col-start-6">
            {features.map((f, i) => (
              <li key={f.title}>
                <button
                  type="button"
                  aria-pressed={i === active}
                  onClick={() => setActive(i)}
                  onPointerEnter={(e) => e.pointerType === "mouse" && setActive(i)}
                  onFocus={() => setActive(i)}
                >
                  <span className="kp-label pt-2">{String(i + 1).padStart(2, "0")}</span>
                  <span className="kps-phone-name">{f.title}</span>
                  <span className={cn("kp-body col-start-2", i !== active && "max-lg:hidden")}>{f.description}</span>
                </button>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
