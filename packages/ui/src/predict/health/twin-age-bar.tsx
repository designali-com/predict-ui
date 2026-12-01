import * as React from "react"

import { cn } from "@workspace/ui/lib/utils"

// "Chart/Age bar": calendar age and biological age on one scale, 30 to 50
// years across the width. A tick marks the calendar age, a needle the
// biological age, and a span joins them. Both marks are named in a legend.

type TwinAgeBarFill =
  /** A full panel: ink span between the tick and the needle. */
  | "filled"
  /** A partial panel: the span is a pale band, named in the legend. */
  | "partial"
  /** Not enough results yet: a faint empty track and one line of text. */
  | "learning"

type TwinAgeBarProps = Omit<React.ComponentProps<"div">, "children"> & {
  /** Figma: Fill. */
  fill?: TwinAgeBarFill
  calendarAge?: number
  biologicalAge?: number
  /** Left end of the scale, in years. */
  min?: number
  /** Right end of the scale, in years. */
  max?: number
  /** Scale labels under the track. Defaults to the ends and the middle. */
  ticks?: number[]
  calendarLabel?: React.ReactNode
  biologicalLabel?: React.ReactNode
  partialLabel?: React.ReactNode
  /** Line shown on `learning`. */
  learningLabel?: React.ReactNode
}

/** Drawing width of the chart, from Figma. The SVG scales to its box. */
const W = 342

function TwinAgeBar({
  fill = "filled",
  calendarAge = 38,
  biologicalAge = 41,
  min = 30,
  max = 50,
  ticks,
  calendarLabel,
  biologicalLabel,
  partialLabel = "Partial panel",
  learningLabel = "Appears after a full panel",
  className,
  "aria-label": ariaLabel,
  ...props
}: TwinAgeBarProps) {
  const span = Math.max(1, max - min)
  const at = (age: number) => (Math.min(max, Math.max(min, age)) - min) / span
  const cal = at(calendarAge) * W
  const bio = at(biologicalAge) * W
  const from = Math.min(cal, bio)
  const to = Math.max(cal, bio)
  const scale = ticks ?? [min, Math.round((min + max) / 2), max]
  const learning = fill === "learning"

  const label =
    ariaLabel ??
    (learning
      ? `Biological age: ${typeof learningLabel === "string" ? learningLabel.toLowerCase() : "not shown yet"}`
      : `Biological age ${biologicalAge}, calendar age ${calendarAge}, on a scale of ${min} to ${max} years${
          fill === "partial" ? ", from a partial panel" : ""
        }`)

  return (
    <div
      role="img"
      aria-label={label}
      data-slot="twin-age-bar"
      data-fill={fill}
      className={cn("flex w-full max-w-[342px] flex-col gap-2 font-app text-[13px] leading-[1.3]", className)}
      {...props}
    >
      <div aria-hidden className="relative h-[54px] w-full">
        <svg
          viewBox={`0 0 ${W} 32`}
          preserveAspectRatio="none"
          className="absolute inset-x-0 top-0 h-8 w-full overflow-visible"
        >
          {/* Track */}
          <rect
            x={0}
            y={10}
            width={W}
            height={12}
            rx={6}
            className={cn("fill-foreground/14 dark:fill-white/18", learning && "opacity-40")}
          />
          {learning ? null : (
            <>
              {/* Span between the two ages */}
              {fill === "partial" ? (
                <rect x={from} y={10} width={to - from} height={12} rx={6} className="fill-brand/12 dark:fill-brand/40" />
              ) : (
                <rect x={from} y={14} width={to - from} height={4} rx={2} className="fill-foreground" />
              )}
              {/* Calendar tick */}
              <rect x={cal - 1} y={6} width={2} height={20} className="fill-subtle" />
            </>
          )}
        </svg>
        {learning ? null : (
          <>
            {/* The needle is HTML so it stays round when the chart is not 342px wide. */}
            <span
              className="absolute top-2 size-4 -translate-x-1/2 rounded-full bg-foreground"
              style={{ left: `${(bio / W) * 100}%` }}
            />
            {scale.map((t, i) => {
              const first = i === 0 && t === min
              const last = i === scale.length - 1 && t === max
              return (
                <span
                  key={t}
                  className={cn(
                    "absolute top-8 whitespace-nowrap text-subtle",
                    first ? "left-0" : last ? "right-0" : "-translate-x-1/2"
                  )}
                  style={first || last ? undefined : { left: `${at(t) * 100}%` }}
                >
                  {t}
                </span>
              )
            })}
          </>
        )}
      </div>

      <div aria-hidden className="flex w-full flex-wrap items-start gap-x-4 gap-y-1.5">
        {learning ? (
          <span className="text-subtle">{learningLabel}</span>
        ) : (
          <>
            <span className="flex items-center gap-1.5 text-subtle">
              <span className="h-3.5 w-0.5 shrink-0 bg-subtle" />
              {calendarLabel ?? `Calendar ${calendarAge}`}
            </span>
            <span className="flex items-center gap-1.5 text-foreground">
              <span className="size-2.5 shrink-0 rounded-full bg-foreground" />
              {biologicalLabel ?? `Biological ${biologicalAge}`}
            </span>
            {fill === "partial" ? (
              <span className="flex items-center gap-1.5 text-subtle">
                <span className="h-2.5 w-4 shrink-0 rounded-[3px] bg-brand/12 dark:bg-brand/40" />
                {partialLabel}
              </span>
            ) : null}
          </>
        )}
      </div>
    </div>
  )
}

export { TwinAgeBar, type TwinAgeBarFill, type TwinAgeBarProps }
