"use client"

import * as React from "react"

import { GlassCard } from "@workspace/ui/components/liquid-glass/glass-card"
import { HealthButton } from "@workspace/ui/predict/health/health-button"
import { cn } from "@workspace/ui/lib/utils"

// "Card/Next step": the one thing to do about a result, and who set it. The
// route follows how far the result is from range. Severe and Extreme book a
// named doctor with a violet button that outranks every other primary on the
// screen. Moderate adds an ink link to share the result.

type NextStepRoute =
  /** In range: a date to retest. */
  | "normal"
  /** One habit worth trying. */
  | "mild"
  /** Talk it through and retest, plus a share link. */
  | "moderate"
  /** A booking with a named doctor. */
  | "severe"
  /** A named doctor has kept a slot today. */
  | "extreme"

type NextStepCardProps = Omit<React.ComponentProps<"div">, "title"> & {
  /** Figma: Route. */
  route?: NextStepRoute
  /** "Next step for LDL cholesterol". */
  title?: React.ReactNode
  /** What to do. Defaults follow the route. */
  body?: React.ReactNode
  /** Who set the step, and when. Defaults follow the route. */
  source?: React.ReactNode
  /** Button label. Defaults follow the route. */
  actionLabel?: React.ReactNode
  onAction?: () => void
  /** Show the share link. On by default for `moderate`. */
  showShare?: boolean
  shareLabel?: React.ReactNode
  onShare?: () => void
}

const defaults: Record<NextStepRoute, { body: string; source: string; action: string }> = {
  normal: { body: "Retest around May 2027.", source: "From your 12 Nov report", action: "Add a reminder" },
  mild: {
    body: "One change worth trying: your nutritionist’s plan.",
    source: "Set by Dr Rao on 14 Nov",
    action: "Open the plan",
  },
  moderate: {
    body: "Talk it through at your next visit and retest in 3 months.",
    source: "Set by Dr Rao on 14 Nov",
    action: "Message Dr Rao",
  },
  severe: {
    body: "Dr Rao has a slot on Tue 1 Dec.",
    source: "Dr Rao reviewed this on 14 Nov",
    action: "Book Tue 10:30 with Dr Rao",
  },
  extreme: {
    body: "Dr Rao has kept a slot for you today.",
    source: "Dr Rao reviewed this on 14 Nov",
    action: "Book today 16:00 with Dr Rao",
  },
}

function NextStepCard({
  route = "normal",
  title = "Next step for LDL cholesterol",
  body,
  source,
  actionLabel,
  onAction,
  showShare,
  shareLabel = "Share this result with your own doctor",
  onShare,
  className,
  ...props
}: NextStepCardProps) {
  const copy = defaults[route]
  const booking = route === "severe" || route === "extreme"
  const share = showShare ?? route === "moderate"

  return (
    <GlassCard
      material="tinted"
      data-slot="next-step-card"
      data-route={route}
      className={cn(
        "relative flex w-full max-w-[382px] flex-col items-start gap-4 rounded-[20px] border border-white/90 bg-lavender p-5 font-app text-foreground dark:border-white/12",
        className
      )}
      {...props}
    >
      <h3 className="w-full text-[17px] leading-[1.25] font-medium tracking-[-0.005em]">{title}</h3>
      <p className="w-full text-[15px] leading-[1.35] text-foreground">{body ?? copy.body}</p>
      <p className="w-full text-[13px] leading-[1.3] text-subtle">{source ?? copy.source}</p>
      <HealthButton variant={booking ? "primary" : "glass"} className="w-full" onClick={onAction}>
        {actionLabel ?? copy.action}
      </HealthButton>
      {share ? (
        <button
          type="button"
          onClick={onShare}
          className="flex min-h-11 items-center py-3 text-left text-[15px] leading-[1.35] text-foreground underline decoration-1 underline-offset-4 outline-none focus-visible:ring-2 focus-visible:ring-foreground focus-visible:ring-offset-2 focus-visible:ring-offset-lavender"
        >
          {shareLabel}
        </button>
      ) : null}
    </GlassCard>
  )
}

export { NextStepCard, type NextStepCardProps, type NextStepRoute }
