"use client"

import * as React from "react"
import { Button as ButtonPrimitive } from "@base-ui/react/button"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "cn"

import { GlassLayer, type GlassOptics } from "@workspace/ui/components/liquid-glass/glass-layer"

// "PREDICT / Button": pill buttons of the app flows, on Base UI's Button. The
// filled variants are tinted liquid glass (the CSS look below is what shows
// until the glass draws, and without WebGL2).

const predictButtonVariants = cva(
  "relative inline-flex shrink-0 items-center justify-center gap-1 rounded-full border border-transparent text-center whitespace-nowrap outline-none select-none transition-[background-color,opacity,transform] focus-visible:ring-2 focus-visible:ring-brand/40 active:translate-y-px disabled:pointer-events-none disabled:opacity-50 data-[disabled]:pointer-events-none data-[disabled]:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        /** Violet, the one main action on a screen ("Send me a code"). */
        primary:
          "bg-brand text-white shadow-[inset_0_4px_6px_rgb(255_255_255/0.4),inset_0_-1px_8px_rgb(255_255_255/0.2)] hover:bg-brand/90",
        /** Lavender, a second action ("Continue with Apple"). */
        soft: "bg-lavender text-foreground shadow-button-soft hover:bg-[color-mix(in_oklch,var(--lavender),var(--brand)_6%)]",
        /** Lavender with violet text, on a dark card ("Tell me when it’s ready"). */
        accent: "bg-lavender text-brand shadow-button-soft hover:bg-[color-mix(in_oklch,var(--lavender),var(--brand)_6%)] dark:text-foreground",
        /** Thin violet outline on a pale fill ("Add a child"). */
        outline:
          "border-brand/40 bg-lavender/40 text-brand hover:bg-lavender/70 dark:border-primary/40 dark:text-primary",
        /** White at 14%, on a dark card ("Add an older report"). */
        "on-dark": "bg-white/14 text-white hover:bg-white/20",
        /** No fill. */
        ghost: "text-foreground hover:bg-tint",
        /** Red, for deleting and stopping. */
        destructive:
          "bg-destructive text-white shadow-[inset_0_4px_6px_rgb(255_255_255/0.25),inset_0_-1px_8px_rgb(255_255_255/0.2)] hover:bg-destructive/90",
      },
      size: {
        /** 48px, 16px text: full-width actions. */
        lg: "h-12 px-7 text-base leading-6 [&_svg:not([class*='size-'])]:size-5",
        /** 44px, 15px text: actions inside cards. */
        md: "h-11 px-4 text-[15px] leading-5 [&_svg:not([class*='size-'])]:size-5",
        /** 26px, 13px text: inline pills ("Connect"). */
        xs: "h-[26px] px-3 text-[13px] leading-4 [&_svg:not([class*='size-'])]:size-3.5",
        /** 36px, 14px text: pills in a top bar ("Ask AI", "Add patient"). */
        sm: "h-9 px-4 text-sm leading-5 [&_svg:not([class*='size-'])]:size-4",
        /** 40px circle for an icon. */
        icon: "size-10 [&_svg:not([class*='size-'])]:size-5",
        /** 48px circle for an icon. */
        "icon-lg": "size-12 [&_svg:not([class*='size-'])]:size-6",
      },
      block: {
        true: "w-full",
        false: "",
      },
    },
    compoundVariants: [{ variant: "soft", size: "lg", className: "text-sm leading-5" }],
    defaultVariants: { variant: "primary", size: "lg", block: false },
  }
)

const glassVariants = new Set(["primary", "soft", "accent", "destructive"])
/** Pale fills read as grey under the full inner shading. */
const softOptics: GlassOptics = { inner: 0.35, fresnel: 0.6 }

type PredictButtonProps = ButtonPrimitive.Props &
  VariantProps<typeof predictButtonVariants> & {
    /** Draw the filled variants as liquid glass. On by default. */
    glass?: boolean
  }

function PredictButton({
  className,
  variant = "primary",
  size = "lg",
  block = false,
  glass = true,
  children,
  ...props
}: PredictButtonProps) {
  const isGlass = glass && glassVariants.has(variant ?? "primary")
  return (
    <ButtonPrimitive
      data-slot="predict-button"
      data-variant={variant}
      data-glass-host={isGlass ? "" : undefined}
      className={cn(predictButtonVariants({ variant, size, block }), className)}
      {...props}
    >
      {isGlass ? (
        <GlassLayer
          material="tinted"
          optics={variant === "soft" || variant === "accent" ? softOptics : undefined}
        />
      ) : null}
      {children}
    </ButtonPrimitive>
  )
}

/** Stack of full-width actions, 8px apart, 290px wide as in the flows. */
function ButtonStack({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="button-stack"
      className={cn("mx-auto flex w-[290px] max-w-full flex-col items-stretch gap-2.5", className)}
      {...props}
    />
  )
}

export { ButtonStack, PredictButton, predictButtonVariants, type PredictButtonProps }
