import type { ReactNode } from "react";

import { MethodBand } from "@/components/services/premium/kit";

interface ServiceMethodProps {
  eyebrow?: string;
  number?: string;
  title: ReactNode;
  intro?: ReactNode;
  steps: { title: string; description: string }[];
}

/** A service's method: a full-width Bocage band, the steps in columns. Nothing pinned. */
export function ServiceMethod({ eyebrow = "Méthode", number = "02", title, intro, steps }: ServiceMethodProps) {
  return <MethodBand n={number} label={eyebrow} title={title} text={intro} steps={steps} />;
}
