import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { Button } from "@/components/ui/button";
import { SectionLabel } from "./fill";

const EMAIL = "contact@krealabs.fr";

/** 08 — Final call to action: a full-screen Bocage band, giant title, the e-mail in very large type. */
export function KpFinalCta({ title, button, studio, n = "08" }: { title: string; button: string; studio: string; n?: string }) {
  return (
    <section className="kp-bocage kl-expressif kp-cta" aria-labelledby="kp-cta-title">
      <div className="kp-wrap w-full py-[clamp(96px,10vw,160px)]" data-scroll data-reveal="stagger">
        <SectionLabel n={n}>Contact</SectionLabel>
        <h2 id="kp-cta-title" className="kp-display mt-10">
          {title}
        </h2>
        <div className="kp-grid items-end gap-y-10">
          <div className="col-span-12 lg:col-span-7">
        <a href={`mailto:${EMAIL}`} className="kp-cta-mail mt-[clamp(40px,5vw,80px)] inline-block">
          {EMAIL}
        </a>
        <div className="mt-[clamp(40px,5vw,72px)] flex flex-col gap-6 sm:flex-row sm:items-center sm:gap-10">
          <Button size="lg" asChild>
            <Link href="/contact">
              {button}
              <ArrowRight aria-hidden />
            </Link>
          </Button>
          <Link href="/studio" className="kp-link kp-body">
            {studio}
            <ArrowRight className="size-5" aria-hidden />
          </Link>
        </div>
          </div>
          {/* 3D slot: the three pieces return and lock into the logo. */}
          <div data-three="cta" className="kp-cta-scene kp-grab col-span-12 lg:col-span-5" aria-hidden />
        </div>
      </div>
    </section>
  );
}
