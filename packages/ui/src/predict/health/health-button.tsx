"use client"

import * as React from "react"
import { Button as ButtonPrimitive } from "@base-ui/react/button"

import { GlassLayer } from "@workspace/ui/components/liquid-glass/glass-layer"
import { cn } from "@workspace/ui/lib/utils"

// "Button" of the health card shells: violet primary, white glass, and an
// underlined ink ghost. Every button is at least 48px high. `state` draws a
// state for docs and screens; real presses and focus draw the same looks.

type HealthButtonStyle = "primary" | "glass" | "ghost"
type HealthButtonState = "default" | "pressed" | "disabled" | "working" | "focus"

type HealthButtonProps = Omit<ButtonPrimitive.Props, "style"> & {
  /** Named `variant` because `style` is the React style prop. Figma: Style. */
  variant?: HealthButtonStyle
  state?: HealthButtonState
  /** Label shown while `state` is `working` ("Syncing"). */
  workingLabel?: React.ReactNode
  style?: React.CSSProperties
}

/** 16px spinner, 8px before the label. */
function MarkSpinner() {
  return (
    <svg
      aria-hidden
      width={16}
      height={16}
      viewBox="0 0 16 16"
      className="shrink-0 animate-spin fill-none stroke-current motion-reduce:animate-none"
      strokeWidth={1.75}
      strokeLinecap="round"
    >
      <path d="M8 1.5A6.5 6.5 0 1 1 1.5 8" />
    </svg>
  )
}

const base =
  "relative inline-flex min-h-12 shrink-0 items-center justify-center gap-2 rounded-full px-[22px] py-3.5 font-app text-[17px] leading-[1.25] font-medium tracking-[-0.005em] whitespace-nowrap outline-none select-none transition-[background-color,transform,opacity] duration-140 ease-out focus-visible:ring-2 focus-visible:ring-foreground focus-visible:ring-offset-2 focus-visible:ring-offset-background motion-reduce:transition-none"

const looks: Record<HealthButtonStyle, { idle: string; pressed: string; disabled: string }> = {
  primary: {
    idle: "bg-brand text-white shadow-[inset_0_4px_6px_rgb(255_255_255/0.25),inset_0_-1px_8px_rgb(255_255_255/0.15)] active:bg-[color-mix(in_oklch,var(--brand),black_15%)]",
    pressed: "bg-[color-mix(in_oklch,var(--brand),black_15%)] text-white",
    disabled: "bg-foreground/8 text-foreground/36 dark:bg-white/10",
  },
  glass: {
    idle: "border border-foreground/8 bg-white text-foreground shadow-[inset_0_1px_0_rgb(255_255_255/0.05)] backdrop-blur-[3px] active:scale-[0.97] active:bg-foreground/8 dark:border-white/10 dark:bg-white/10",
    pressed: "scale-[0.97] border border-foreground/8 bg-foreground/8 text-foreground backdrop-blur-[3px] dark:border-white/10 dark:bg-white/14",
    disabled: "border border-foreground/8 bg-transparent text-foreground/36 dark:border-white/10",
  },
  ghost: {
    idle: "text-foreground underline decoration-1 underline-offset-4 active:bg-foreground/8 dark:active:bg-white/10",
    pressed: "bg-foreground/8 text-foreground underline decoration-1 underline-offset-4 dark:bg-white/10",
    disabled: "text-foreground/36 underline decoration-1 underline-offset-4",
  },
}

function HealthButton({
  variant = "primary",
  state = "default",
  workingLabel = "Syncing",
  disabled,
  className,
  children = "Ask Predict AI",
  ...props
}: HealthButtonProps) {
  const isDisabled = disabled || state === "disabled"
  const working = state === "working"
  const look = looks[variant]
  // Glass only where the button is filled and live.
  const glass = !isDisabled && state !== "pressed" && variant !== "ghost"

  return (
    <ButtonPrimitive
      data-slot="health-button"
      data-variant={variant}
      data-state={state}
      data-glass-host={glass ? "" : undefined}
      disabled={isDisabled}
      focusableWhenDisabled={working}
      aria-busy={working || undefined}
      aria-disabled={working || undefined}
      className={cn(
        base,
        isDisabled ? look.disabled : state === "pressed" ? look.pressed : look.idle,
        working && "pointer-events-none",
        state === "focus" && "ring-2 ring-foreground ring-offset-2 ring-offset-background",
        className
      )}
      {...props}
    >
      {glass ? (
        <GlassLayer
          material={variant === "primary" ? "tinted" : "clear"}
          tint={variant === "glass" ? 0.9 : undefined}
          swell={!working}
        />
      ) : null}
      {working ? (
        <>
          <MarkSpinner />
          <span className="animate-pulse motion-reduce:animate-none">{workingLabel}</span>
        </>
      ) : (
        children
      )}
    </ButtonPrimitive>
  )
}

export { HealthButton, type HealthButtonProps, type HealthButtonState, type HealthButtonStyle }
