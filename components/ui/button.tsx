import * as React from "react"
import { Slot } from "@radix-ui/react-slot"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

/**
 * Button - Krealabs studio
 *
 * Charte Pièces : boutons en pilule, aplats sans ombre ni dégradé, 48 px de haut,
 * 17 px gras. Flèche dans une pastille (le disque). 2 tailles (md/lg), 3 variantes
 * principales (default/secondary/ghost) + 2 spécialisées (destructive/link).
 * Les variantes `outline` et `sm` sont conservées pour la compat des call sites.
 */
const buttonVariants = cva(
  [
    "studio-button relative inline-flex items-center justify-center gap-3 whitespace-nowrap",
    "rounded-full border-2 border-transparent font-bold tracking-[-0.01em]",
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
        default: "h-12 px-[26px] text-[1.0625rem]",
        md: "h-12 px-[26px] text-[1.0625rem]",
        sm: "h-11 px-5 text-base",
        lg: "studio-button-lg h-14 px-8 text-[1.0625rem]",
        xl: "studio-button-lg h-14 px-8 text-[1.0625rem]",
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
