import * as React from "react"
import { Slot } from "@radix-ui/react-slot"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

/**
 * Button - Krealabs studio
 *
 * Boutons rectangulaires (coins 2 px), aplats sans ombre ni dégradé, 52 à 56 px
 * de haut, 17 px gras. La flèche glisse au survol. 2 tailles (md/lg), 3 variantes
 * principales (default/secondary/ghost) + 2 spécialisées (destructive/link).
 * Les variantes `outline` et `sm` sont conservées pour la compat des call sites.
 */
const buttonVariants = cva(
  [
    // Labels wrap only when the button would be wider than its container
    // (320 px screens, 400 % zoom: WCAG 1.4.10); it never shrinks otherwise.
    "studio-button relative inline-flex max-w-full shrink-0 items-center justify-center gap-3 text-center",
    "rounded-[2px] border-2 border-transparent font-bold tracking-[-0.01em]",
    "transition-colors duration-[160ms] ease-[cubic-bezier(0.2,0,0,1)]",
    "focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-[var(--kl-colza)]",
    "disabled:pointer-events-none disabled:opacity-40",
    "[&_svg]:size-4 [&_svg]:shrink-0 [&_svg]:transition-transform",
  ].join(" "),
  {
    variants: {
      variant: {
        default: [
          "studio-button-primary bg-[var(--accent)] text-[var(--accent-foreground)]",
          "hover:bg-[var(--accent-hover)]",
        ].join(" "),
        secondary: [
          "studio-button-secondary bg-transparent text-[var(--foreground)]",
          "border-[var(--foreground)]",
          "hover:bg-[var(--accent-subtle)]",
        ].join(" "),
        outline: [
          "studio-button-outline bg-transparent text-[var(--foreground)]",
          "border-[var(--foreground)]",
          "hover:bg-[var(--accent-subtle)]",
        ].join(" "),
        ghost: [
          "bg-transparent text-[var(--foreground)]",
          "hover:bg-[var(--accent-subtle)]",
        ].join(" "),
        destructive: [
          "bg-[var(--danger)] text-white",
          "hover:bg-[var(--danger)]/90",
          "active:translate-y-px",
        ].join(" "),
        link: [
          "h-auto p-0 text-[var(--accent-ink)] underline-offset-4",
          "hover:underline",
        ].join(" "),
      },
      size: {
        default: "min-h-[52px] py-2 px-6 text-[1.0625rem]",
        md: "min-h-[52px] py-2 px-6 text-[1.0625rem]",
        sm: "min-h-11 py-2 px-5 text-base",
        lg: "studio-button-lg min-h-14 py-2 px-7 text-[1.0625rem]",
        xl: "studio-button-lg min-h-14 py-2 px-7 text-[1.0625rem]",
        icon: "h-11 w-11",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  },
)

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button"
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    )
  },
)
Button.displayName = "Button"

export { Button, buttonVariants }
