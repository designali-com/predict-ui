"use client"

import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "cn"

import { GlassCard } from "@workspace/ui/components/liquid-glass/glass-card"

// "PREDICT / Surface / Card": the rounded, inner-glowing surfaces every flow is
// built from. 40px corners, a 30px violet inner glow.

const surfaceCardVariants = cva("relative isolate flex flex-col overflow-hidden text-foreground", {
  variants: {
    tone: {
      /** Lavender at 20% with the violet inner glow: lists and groups ("Care team"). */
      glow: "bg-lavender/20 shadow-surface",
      /** Solid lavender with the inner glow: examples and highlights ("Example, not your result"). */
      lavender: "border border-lavender bg-lavender shadow-surface",
      /** White with a hairline: a step inside a page ("Your next step"). */
      white: "border border-black/6 bg-background shadow-[0_6px_20px_rgb(66_0_128/0.06)] dark:border-white/10",
      /** Deep violet, over the body image ("Your sample is at the lab"). */
      dark: "bg-[rgb(51_0_102/0.62)] text-white shadow-surface backdrop-blur-md",
    },
    radius: {
      lg: "rounded-[40px]",
      md: "rounded-[24px]",
      sm: "rounded-[16px]",
    },
    padding: {
      none: "",
      sm: "p-4",
      md: "p-5",
      lg: "p-6",
    },
  },
  defaultVariants: { tone: "glow", radius: "lg", padding: "md" },
})

type SurfaceCardProps = React.ComponentProps<"div"> & VariantProps<typeof surfaceCardVariants>

function SurfaceCard({ tone, radius, padding, className, ...props }: SurfaceCardProps) {
  return (
    <div
      data-slot="surface-card"
      data-tone={tone ?? "glow"}
      className={cn(surfaceCardVariants({ tone, radius, padding }), className)}
      {...props}
    />
  )
}

/**
 * A surface card of clear liquid glass: what slides behind it bends at the rim.
 * Use it over the body image or the violet glow.
 */
function GlassSurfaceCard({
  className,
  ...props
}: React.ComponentProps<typeof GlassCard>) {
  return (
    <GlassCard
      data-slot="surface-card"
      data-tone="glass"
      tint={0.55}
      className={cn("relative flex flex-col rounded-[40px] p-5", className)}
      {...props}
    />
  )
}

function SurfaceCardHeader({
  action,
  className,
  children,
  ...props
}: React.ComponentProps<"div"> & { action?: React.ReactNode }) {
  return (
    <div
      data-slot="surface-card-header"
      className={cn("flex items-start justify-between gap-3", className)}
      {...props}
    >
      <div className="flex min-w-0 flex-col gap-1.5">{children}</div>
      {action}
    </div>
  )
}

/** 13px violet line over a title ("Example, not your result"). */
function SurfaceCardEyebrow({ className, ...props }: React.ComponentProps<"p">) {
  return (
    <p
      data-slot="surface-card-eyebrow"
      className={cn(
        "text-[13px] leading-[1.25] font-medium text-brand in-data-[tone=dark]:text-white/90 dark:text-primary",
        className
      )}
      {...props}
    />
  )
}

/** Card title: 21px ("Care team"); `size="sm"` is 18px medium, `size="lg"` 20px medium. */
function SurfaceCardTitle({
  size = "md",
  className,
  ...props
}: React.ComponentProps<"h3"> & { size?: "sm" | "md" | "lg" }) {
  return (
    <h3
      data-slot="surface-card-title"
      className={cn(
        size === "md" && "text-[21px] leading-6 font-normal",
        size === "lg" && "text-xl leading-[1.25] font-medium",
        size === "sm" && "text-lg leading-[1.25] font-medium",
        className
      )}
      {...props}
    />
  )
}

/** 13–14px body under a title. */
function SurfaceCardDescription({
  size = "sm",
  className,
  ...props
}: React.ComponentProps<"p"> & { size?: "xs" | "sm" }) {
  return (
    <p
      data-slot="surface-card-description"
      className={cn(
        size === "xs" ? "text-[13px] leading-[1.25]" : "text-sm leading-5",
        "text-foreground in-data-[tone=dark]:text-white/90",
        className
      )}
      {...props}
    />
  )
}

/** A big reading with its unit: "102 mg/dL". */
function SurfaceCardValue({
  value,
  unit,
  className,
  ...props
}: React.ComponentProps<"p"> & { value: React.ReactNode; unit?: React.ReactNode }) {
  return (
    <p
      data-slot="surface-card-value"
      className={cn("flex items-baseline gap-2 text-foreground", className)}
      {...props}
    >
      <span className="text-[48px] leading-none font-normal tabular-nums">{value}</span>
      {unit ? <span className="text-base text-subtle">{unit}</span> : null}
    </p>
  )
}

export {
  GlassSurfaceCard,
  SurfaceCard,
  SurfaceCardDescription,
  SurfaceCardEyebrow,
  SurfaceCardHeader,
  SurfaceCardTitle,
  SurfaceCardValue,
  surfaceCardVariants,
  type SurfaceCardProps,
}
