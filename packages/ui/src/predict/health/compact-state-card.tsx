"use client"

import * as React from "react"

import { HealthButton } from "@workspace/ui/predict/health/health-button"
import { MetricGlyph } from "@workspace/ui/predict/health/metric-page-card"
import { cn } from "@workspace/ui/lib/utils"

// "Card/Compact state": a metric that cannot show its number yet, in a list
// (Row, 64px high) or a grid (Tile, 180 by 166). States that open the metric
// page end in a chevron and the whole card is the button. States with a fix
// (Stale, Error) carry a 44px glass pill instead.

type CompactStateLayout = "row" | "tile"

type CompactState =
  | "loading"
  | "no-data"
  | "stale"
  | "disconnected"
  | "error"
  | "devices-disagree"
  | "partial"
  /** Row only in Figma: draws the pressed look on a row that opens. */
  | "pressed"

type CompactStateCardProps = Omit<React.ComponentProps<"div">, "title" | "onClick"> & {
  layout?: CompactStateLayout
  state?: CompactState
  title?: React.ReactNode
  /** The state line. Each state has a default. */
  status?: React.ReactNode
  /** Last sync, used by the `stale` default. */
  since?: string
  /** Label of the pill on `stale` and `error`. */
  actionLabel?: React.ReactNode
  onAction?: () => void
  /** Opens the metric page, on states with a chevron. */
  onOpen?: () => void
}

const defaultStatus = (state: CompactState, since: string): string | null =>
  ({
    loading: null,
    "no-data": "No readings yet",
    stale: `Not synced since ${since.replace(/ /g, " ")}`,
    disconnected: "Access off",
    error: "Didn’t load",
    "devices-disagree": "Ring and watch differ",
    partial: "6 of 7 nights",
    pressed: "Ring and watch differ",
  })[state]

const defaultActionLabel: Partial<Record<CompactState, string>> = {
  stale: "Sync now",
  error: "Try again",
}

const opens = new Set<CompactState>(["no-data", "disconnected", "devices-disagree", "partial", "pressed"])

function RowChevron({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden
      width={7}
      height={12}
      viewBox="0 0 7 12"
      className={cn("shrink-0 fill-none stroke-subtle", className)}
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="m1 1 5 5-5 5" />
    </svg>
  )
}

const surface =
  "relative border border-white/90 bg-lavender font-app text-foreground rounded-[20px] dark:border-white/10 transition-[transform,background-color] duration-140 ease-out motion-reduce:transition-none"
const pressedFill = "bg-[color-mix(in_oklch,var(--lavender),var(--foreground)_8%)] dark:bg-white/14"

function CompactStateCard({
  layout = "row",
  state = "stale",
  title = "Resting heart rate",
  status,
  since = "Wed 4 Nov",
  actionLabel,
  onAction,
  onOpen,
  className,
  ...props
}: CompactStateCardProps) {
  const isOpen = opens.has(state)
  const pressed = state === "pressed"
  const label = status ?? defaultStatus(state, since)
  const action = defaultActionLabel[state] ? (
    <HealthButton
      variant="glass"
      onClick={onAction}
      className="h-11 min-h-11 px-4 py-0 text-[13px] leading-[1.3] font-medium tracking-normal"
    >
      {actionLabel ?? defaultActionLabel[state]}
    </HealthButton>
  ) : null
  const loadingLine =
    layout === "row" ? (
      <span aria-hidden className="mt-1 block h-3 w-24 rounded-full bg-foreground/8 dark:bg-white/10" />
    ) : (
      <span aria-hidden className="block h-9 w-24 rounded-lg bg-foreground/8 dark:bg-white/10" />
    )

  const body =
    layout === "row" ? (
      <>
        <span className="flex min-w-0 flex-1 flex-col gap-0.5 text-left">
          <span className="truncate text-[17px] leading-[1.25] font-medium tracking-[-0.005em]">{title}</span>
          {state === "loading" ? (
            <>
              {loadingLine}
              <span className="sr-only">Loading</span>
            </>
          ) : (
            <span className="truncate text-[13px] leading-[1.3] text-subtle">{label}</span>
          )}
        </span>
        {isOpen ? <RowChevron /> : null}
      </>
    ) : (
      <>
        <span className="flex w-full items-center gap-1.5">
          <MetricGlyph />
          <span className="min-w-0 flex-1 text-left text-[13px] leading-[1.3] font-medium break-words text-subtle">{title}</span>
          {isOpen ? <RowChevron className="h-2.5" /> : null}
        </span>
        {state === "loading" ? (
          <>
            {loadingLine}
            <span className="sr-only">Loading</span>
          </>
        ) : (
          <span className="w-full text-left text-[15px] leading-[1.35] break-words">{label}</span>
        )}
      </>
    )

  const shape =
    layout === "row"
      ? "flex h-16 w-full max-w-[342px] items-center gap-2.5 px-4 py-2.5"
      : "flex h-[166px] w-full max-w-[180px] flex-col items-start gap-2 p-4"

  if (isOpen) {
    return (
      <div data-slot="compact-state-card" data-layout={layout} data-state={state} className={cn("w-full", layout === "row" ? "max-w-[342px]" : "max-w-[180px]", className)} {...props}>
        <button
          type="button"
          onClick={onOpen}
          data-pressed={pressed ? "" : undefined}
          className={cn(
            surface,
            shape,
            "cursor-pointer outline-none focus-visible:ring-2 focus-visible:ring-foreground focus-visible:ring-offset-2 focus-visible:ring-offset-background active:scale-[0.97]",
            pressed ? cn(pressedFill, "scale-[0.97]") : cn("active:bg-[color-mix(in_oklch,var(--lavender),var(--foreground)_8%)]", "dark:active:bg-white/14")
          )}
        >
          {body}
        </button>
      </div>
    )
  }

  return (
    <div
      data-slot="compact-state-card"
      data-layout={layout}
      data-state={state}
      aria-busy={state === "loading" || undefined}
      className={cn(surface, shape, className)}
      {...props}
    >
      {body}
      {layout === "tile" && action ? <span aria-hidden className="min-h-0 flex-1" /> : null}
      {action}
    </div>
  )
}

export { CompactStateCard, type CompactState, type CompactStateCardProps, type CompactStateLayout }
