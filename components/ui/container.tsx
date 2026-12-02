import * as React from "react"

import { cn } from "@/lib/utils"

interface ContainerProps extends React.HTMLAttributes<HTMLDivElement> {
  size?: "default" | "narrow" | "wide" | "full"
  as?: "div" | "section" | "header" | "footer" | "main" | "article"
}

const sizeMap = {
  narrow: "max-w-[52rem]",
  default: "max-w-[90rem]",
  wide: "max-w-[107.5rem]",
  full: "max-w-none",
} as const

export const Container = React.forwardRef<HTMLDivElement, ContainerProps>(
  ({ className, size = "default", as = "div", children, ...props }, ref) => {
    const Comp = as as React.ElementType
    return (
      <Comp
        ref={ref}
        className={cn(
          "w-full mx-auto px-[var(--kl-gutter)]",
          sizeMap[size],
          className,
        )}
        {...props}
      >
        {children}
      </Comp>
    )
  },
)
Container.displayName = "Container"
