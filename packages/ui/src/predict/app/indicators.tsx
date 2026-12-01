"use client"

import * as React from "react"
import { Progress, ProgressIndicator, ProgressTrack } from "@ui-sdk/react/progress"
import { cn } from "cn"

// Small read-outs used across the flows: where a test is, where a value sits
// in its range, how far a goal has come, and short labels.

/**
 * Where something is in a short sequence ("Collected · At the lab · Report").
 * `current` is the index of the step in progress; steps before it are done.
 */
function StageTrack({
  stages,
  current,
  tone = "on-dark",
  className,
  ...props
}: React.ComponentProps<"ol"> & {
  stages: string[]
  current: number
  /** `on-dark` for the violet card over the body, `default` for light surfaces. */
  tone?: "on-dark" | "default"
}) {
  const color = tone === "on-dark" ? "text-white" : "text-brand dark:text-primary"
  return (
    <ol
      data-slot="stage-track"
      className={cn("flex w-full flex-col gap-2 py-1", color, className)}
      {...props}
    >
      <li aria-hidden="true" className="flex items-center gap-1.5">
        {stages.map((stage, index) => {
          const done = index < current
          const active = index === current
          return (
            <React.Fragment key={stage}>
              {index > 0 ? (
                <span className={cn("h-0.5 flex-1 rounded-full bg-current", index > current && "opacity-40")} />
              ) : null}
              <span
                className={cn(
                  "shrink-0 rounded-full border-[1.5px] border-current",
                  active ? "size-3.5 bg-current" : "size-2.5",
                  done && "bg-current"
                )}
              />
            </React.Fragment>
          )
        })}
      </li>
      <li className="flex justify-between text-[13px] leading-[1.25]">
        {stages.map((stage, index) => (
          <span
            key={stage}
            aria-current={index === current ? "step" : undefined}
            className="opacity-92 last:text-end"
          >
            {stage}
          </span>
        ))}
      </li>
    </ol>
  )
}

/**
 * A value against its reference range: the lavender track, the in-range part
 * filled, a tick at the limit and a dot at the value.
 */
function RangeBar({
  min,
  max,
  low,
  high,
  value,
  valueLabel,
  limitLabel,
  className,
  ...props
}: React.ComponentProps<"div"> & {
  /** Ends of the drawn scale. */
  min: number
  max: number
  /** The lab's range. Leave one out for a one-sided limit. */
  low?: number
  high?: number
  value: number
  /** Shown over the dot; the value by default. */
  valueLabel?: React.ReactNode
  /** Shown under the limit tick ("Your lab’s limit"). */
  limitLabel?: React.ReactNode
}) {
  const at = (n: number) => `${((Math.min(max, Math.max(min, n)) - min) / (max - min)) * 100}%`
  const from = low ?? min
  const to = high ?? max
  const limit = high ?? low
  return (
    <div data-slot="range-bar" className={cn("relative w-full pt-6 pb-5", className)} {...props}>
      <span
        className="absolute top-0 -translate-x-1/2 text-[13px] leading-[1.25] font-medium text-foreground"
        style={{ left: at(value) }}
      >
        {valueLabel ?? value}
      </span>
      <div className="relative h-2 w-full rounded-full bg-background/80">
        <span
          className="absolute inset-y-0 rounded-full bg-brand/25"
          style={{ left: at(from), width: `calc(${at(to)} - ${at(from)})` }}
        />
        {limit !== undefined ? (
          <span className="absolute -top-1.5 h-5 w-0.5 -translate-x-1/2 rounded-full bg-brand" style={{ left: at(limit) }} />
        ) : null}
        <span
          className="absolute top-1/2 size-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand ring-2 ring-background"
          style={{ left: at(value) }}
        />
      </div>
      {limitLabel && limit !== undefined ? (
        <span
          className="absolute bottom-0 -translate-x-1/2 text-[11px] leading-[1.25] whitespace-nowrap text-subtle"
          style={{ left: at(limit) }}
        >
          {limitLabel}
        </span>
      ) : null}
    </div>
  )
}

/** A thin goal bar ("Together, 75% of the way"), on ui-sdk's Progress. */
function AppProgress({
  value,
  max = 100,
  className,
  ...props
}: Omit<React.ComponentProps<typeof Progress>, "children"> & { value: number | null; max?: number }) {
  return (
    <Progress value={value} max={max} className={cn("w-full", className)} {...props}>
      <ProgressTrack className="relative h-2 w-full overflow-hidden rounded-full bg-[#c4bcd6] dark:bg-white/15">
        <ProgressIndicator
          className="h-full rounded-full bg-brand transition-[width] duration-500"
          style={{ width: value === null ? "40%" : `${(value / max) * 100}%` }}
        />
      </ProgressTrack>
    </Progress>
  )
}

/** A short lavender label ("From Today: daily brief", "Example"). */
function AppChip({
  tone = "lavender",
  size = "md",
  className,
  ...props
}: React.ComponentProps<"span"> & {
  tone?: "lavender" | "outline" | "brand" | "warning"
  /** `sm` is the 28px status label with 12px text. */
  size?: "sm" | "md"
}) {
  return (
    <span
      data-slot="app-chip"
      className={cn(
        "inline-flex items-center gap-2 rounded-full leading-none font-medium",
        size === "md" ? "h-8 px-3 text-[13px]" : "h-7 px-2.5 text-xs",
        tone === "lavender" && "bg-lavender text-brand dark:text-primary",
        tone === "outline" && "border border-brand/30 text-brand dark:text-primary",
        tone === "brand" && "bg-brand text-white",
        tone === "warning" && "bg-[#fff1e0] text-[#8a4b00]",
        className
      )}
      {...props}
    />
  )
}

export { AppChip, AppProgress, RangeBar, StageTrack }
