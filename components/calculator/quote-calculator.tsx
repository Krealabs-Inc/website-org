"use client";

import { useMemo, useState } from "react";
import { ArrowRight, Check, Loader2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";
import {
  PROJECT_TYPES,
  FEATURES,
  URGENCY_MULTIPLIERS,
  calculateEstimate,
  formatPrice,
  type ProjectType,
  type Urgency,
} from "@/lib/quote-calculator";

/**
 * Calculator as a receipt: every choice is visible on the left (no
 * wizard), and each one prints a new line on the ticket on the right,
 * down to the estimated total. The ticket can then be sent by email.
 */
export function QuoteCalculator() {
  const [projectType, setProjectType] = useState<ProjectType | null>(null);
  const [featureSlugs, setFeatureSlugs] = useState<string[]>([]);
  const [urgency, setUrgency] = useState<Urgency>("normal");
  const [contact, setContact] = useState({ name: "", email: "", message: "" });
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const applicable = useMemo(() => (projectType ? FEATURES.filter((f) => f.applicableTo.includes(projectType)) : []), [projectType]);
  const estimate = useMemo(
    () => (projectType ? calculateEstimate({ projectType, featureSlugs, urgency }) : null),
    [projectType, featureSlugs, urgency],
  );
  const toggle = (slug: string) => setFeatureSlugs((p) => (p.includes(slug) ? p.filter((s) => s !== slug) : [...p, slug]));

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!estimate) return;
    setSubmitting(true);
    setSubmitError(null);
    try {
      const fd = new FormData();
      fd.set("requestType", "devis");
      fd.set("name", contact.name);
      fd.set("email", contact.email);
      fd.set(
        "message",
        [
          `[Calculateur] Type de projet : ${estimate.projectType.label}`,
          `Fonctionnalités : ${estimate.features.map((f) => f.label).join(", ") || "(aucune)"}`,
          `Urgence : ${URGENCY_MULTIPLIERS[urgency].label}`,
          `Fourchette estimée : ${formatPrice(estimate.min)} - ${formatPrice(estimate.max)}`,
          "",
          "Message du visiteur :",
          contact.message || "(aucun)",
        ].join("\n"),
      );
      fd.set("pricingOption", estimate.projectType.slug);
      const res = await fetch("/api/contact", { method: "POST", body: fd });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.error || `HTTP ${res.status}`);
      }
      setSubmitted(true);
    } catch (err) {
      setSubmitError(err instanceof Error ? err.message : "Erreur inconnue");
    } finally {
      setSubmitting(false);
    }
  }

  const urgencyMeta = URGENCY_MULTIPLIERS[urgency];
  const pct = Math.round((urgencyMeta.multiplier - 1) * 100);

  return (
    <div className="kp-grid gap-y-16">
      {/* ===== Choices ===== */}
      <div className="col-span-12 space-y-[clamp(56px,6vw,96px)] lg:col-span-7">
        <fieldset>
          <legend className="kp-label mb-8">
            <span>02</span>
            <span aria-hidden>—</span>
            <span>Votre projet</span>
          </legend>
          <div className="calc-options">
            {PROJECT_TYPES.map((p) => (
              <label key={p.slug} className={cn("calc-option", projectType === p.slug && "is-on")}>
                <input
                  type="radio"
                  name="project"
                  className="sr-only"
                  checked={projectType === p.slug}
                  onChange={() => {
                    setProjectType(p.slug);
                    setFeatureSlugs([]);
                  }}
                />
                <span className="calc-mark is-radio" aria-hidden />
                <span className="min-w-0">
                  <span className="ki-opt-title block">{p.label}</span>
                  <span className="ki-opt-text mt-1 block">{p.shortDescription}</span>
                </span>
                <span className="calc-price">dès {formatPrice(p.baseRange[0])}</span>
              </label>
            ))}
          </div>
        </fieldset>

        <fieldset disabled={!projectType}>
          <legend className="kp-label mb-8">
            <span>03</span>
            <span aria-hidden>—</span>
            <span>Options</span>
          </legend>
          {!projectType ? (
            <p className="kp-body">Choisissez d’abord votre projet : les options possibles en dépendent.</p>
          ) : applicable.length === 0 ? (
            <p className="kp-body">Pas d’option à ajouter pour ce type de projet.</p>
          ) : (
            <div className="calc-options">
              {applicable.map((f) => {
                const on = featureSlugs.includes(f.slug);
                return (
                  <label key={f.slug} className={cn("calc-option", on && "is-on")}>
                    <input type="checkbox" className="sr-only" checked={on} onChange={() => toggle(f.slug)} />
                    <span className="calc-mark" aria-hidden>
                      {on && <Check className="size-3" />}
                    </span>
                    <span className="min-w-0">
                      <span className="ki-opt-title block">{f.label}</span>
                      <span className="ki-opt-text mt-1 block">{f.description}</span>
                    </span>
                    <span className="calc-price">+{formatPrice(f.costRange[0])}</span>
                  </label>
                );
              })}
            </div>
          )}
        </fieldset>

        <fieldset>
          <legend className="kp-label mb-8">
            <span>04</span>
            <span aria-hidden>—</span>
            <span>Votre délai</span>
          </legend>
          <div className="calc-segments">
            {(Object.keys(URGENCY_MULTIPLIERS) as Urgency[]).map((u) => (
              <label key={u} className={cn("calc-segment", urgency === u && "is-on")}>
                <input type="radio" name="urgency" className="sr-only" checked={urgency === u} onChange={() => setUrgency(u)} />
                <span className="ki-opt-title">{URGENCY_MULTIPLIERS[u].label}</span>
                <span className="ki-opt-text">{URGENCY_MULTIPLIERS[u].description}</span>
              </label>
            ))}
          </div>
        </fieldset>
      </div>

      {/* ===== The receipt ===== */}
      <div className="col-span-12 lg:col-span-5 lg:col-start-8">
        <div className="lg:sticky lg:top-28">
          <div className="rcpt" aria-live="polite">
            <p className="rcpt-brand">KREALABS</p>
            <p className="rcpt-sub">Ticket d’estimation · Rouen, Normandie</p>
            <p className="rcpt-rule" aria-hidden />

            {!estimate ? (
              <p className="rcpt-wait">En attente de votre projet<span className="rcpt-caret" aria-hidden>_</span></p>
            ) : (
              <>
                <div key={estimate.projectType.slug} className="rcpt-line">
                  <span>{estimate.projectType.label}</span>
                  <span>
                    {formatPrice(estimate.projectType.baseRange[0])} – {formatPrice(estimate.projectType.baseRange[1])}
                  </span>
                </div>
                {estimate.features.map((f) => (
                  <div key={f.slug} className="rcpt-line is-option">
                    <span>+ {f.label}</span>
                    <span>
                      {formatPrice(f.costRange[0])} – {formatPrice(f.costRange[1])}
                    </span>
                  </div>
                ))}
                {pct !== 0 && (
                  <div key={urgency} className="rcpt-line is-option">
                    <span>{urgencyMeta.label}</span>
                    <span>{pct > 0 ? `+${pct} %` : `${pct} %`}</span>
                  </div>
                )}
                <p className="rcpt-rule" aria-hidden />
                <div key={`${estimate.min}-${estimate.max}`} className="rcpt-total">
                  <span>Total estimé HT</span>
                  <span>
                    {formatPrice(estimate.min)} – {formatPrice(estimate.max)}
                  </span>
                </div>
                <div className="rcpt-line is-meta">
                  <span>Délai indicatif</span>
                  <span>{estimate.timeline}</span>
                </div>
              </>
            )}
            <p className="rcpt-rule" aria-hidden />
            <p className="rcpt-note">Estimation indicative, pas un devis. Prix ferme après un premier rendez-vous offert.</p>
          </div>

          {/* Send the ticket */}
          {estimate &&
            (submitted ? (
              <div className="calc-sent" role="status">
                <Check className="size-6 shrink-0 text-[var(--kl-bocage)]" aria-hidden />
                <p className="kp-body">
                  Envoyé à <strong className="font-medium">{contact.email}</strong>. On revient vers vous sous 24h ouvrées.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="calc-send">
                <p className="kp-h3">Recevoir ce ticket par email</p>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <label className="ki-field-label">
                    Prénom et nom
                    <Input className="ki-input" required autoComplete="name" placeholder="Jean Dupont" value={contact.name} onChange={(e) => setContact({ ...contact, name: e.target.value })} />
                  </label>
                  <label className="ki-field-label">
                    Email
                    <Input className="ki-input" required type="email" autoComplete="email" placeholder="votre@email.fr" value={contact.email} onChange={(e) => setContact({ ...contact, email: e.target.value })} />
                  </label>
                </div>
                <label className="ki-field-label">
                  <span>Message <span className="ki-optional">(optionnel)</span></span>
                  <Textarea className="ki-input !min-h-[112px]" rows={3} placeholder="Un mot sur votre contexte" value={contact.message} onChange={(e) => setContact({ ...contact, message: e.target.value })} />
                </label>
                {submitError && <p role="alert" className="kp-caption font-semibold text-[#A3261B]">{submitError}</p>}
                <Button type="submit" size="lg" disabled={submitting} className="w-full">
                  {submitting ? (
                    <>
                      <Loader2 className="size-4 animate-spin" />
                      Envoi en cours…
                    </>
                  ) : (
                    <>
                      Recevoir mon estimation
                      <ArrowRight className="size-4" />
                    </>
                  )}
                </Button>
                <p className="kp-caption kp-muted">
                  Vos données servent uniquement à vous répondre.{" "}
                  <a href="/legal/politique-confidentialite" className="underline underline-offset-2">
                    Confidentialité
                  </a>
                </p>
              </form>
            ))}
        </div>
      </div>
    </div>
  );
}
