import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

const badgeVariants = cva(
  "inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-sm font-bold transition-colors duration-[160ms] focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-[var(--kl-colza)]",
  {
    variants: {
      variant: {
        default:
          "border-transparent bg-[var(--tag)] text-[var(--tag-foreground)]",
        secondary:
          "border-transparent bg-[var(--accent-subtle)] text-[var(--foreground)]",
        outline:
          "border-[var(--border-strong)] bg-transparent text-[var(--foreground)]",
        destructive:
          "border-transparent bg-[#FDECEA] text-[#B42318]",
        success:
          "border-transparent bg-[#E3F1E8] text-[#1E7A46]",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  },
)

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return (
    <div className={cn(badgeVariants({ variant }), className)} {...props} />
  )
}

export { Badge, badgeVariants }
