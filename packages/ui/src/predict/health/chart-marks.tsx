import * as React from "react"

import { cn } from "@workspace/ui/lib/utils"

// "Chart/Marks": a row of slots that counts the nights recorded while your
// usual range is being learned. Recorded nights are ink dots, the newest has a
// halo, a missed night is an open ring, and the slots still to fill are small
// dots. The row always runs x 12 to 330 at y 20.

type ChartMarksProps = Omit<React.ComponentProps<"div">, "children"> & {
  /** Nights recorded so far, 1 to `nightsNeeded`. */
  nightsSoFar?: number
  /** A missed night sits just before the newest. It adds a slot, so every recorded-night slot remains. */
  missedNight?: boolean
  /** More than one missed night. Overrides `missedNight`. */
  missedNights?: number
  /** Nights needed before your usual range is ready. */
  nightsNeeded?: number
}

type Slot = "recorded" | "last" | "missed" | "empty"

const WIDTH = 342
const HEIGHT = 40
const X_START = 12
const X_END = 330
const Y = 20

function ChartMarks({
  nightsSoFar = 7,
  missedNight = false,
  missedNights,
  nightsNeeded = 14,
  className,
  "aria-label": ariaLabel,
  ...props
}: ChartMarksProps) {
  const needed = Math.max(1, Math.round(nightsNeeded))
  const k = Math.min(needed, Math.max(0, Math.round(nightsSoFar)))
  const missed = Math.max(0, Math.round(missedNights ?? (missedNight ? 1 : 0)))

  const slots: Slot[] = [
    ...Array<Slot>(Math.max(0, k - 1)).fill("recorded"),
    ...Array<Slot>(missed).fill("missed"),
    ...(k > 0 ? (["last"] as Slot[]) : []),
    ...Array<Slot>(needed - k).fill("empty"),
  ]
  const pitch = (X_END - X_START) / Math.max(1, slots.length - 1)

  const left = needed - k
  const label =
    ariaLabel ??
    `${k} of ${needed} nights. ${left > 0 ? `${left} more before your usual range.` : "Your usual range is ready."}${
      missed > 0 ? ` ${missed} ${missed === 1 ? "night" : "nights"} without a reading.` : ""
    }`

  return (
    <div
      role="img"
      aria-label={label}
      data-slot="chart-marks"
      className={cn("h-10 w-[342px] shrink-0", className)}
      {...props}
    >
      <svg aria-hidden width={WIDTH} height={HEIGHT} viewBox={`0 0 ${WIDTH} ${HEIGHT}`} className="block">
        {slots.map((slot, i) => {
          const cx = X_START + i * pitch
          if (slot === "recorded") return <circle key={i} cx={cx} cy={Y} r={5} className="fill-foreground" />
          if (slot === "last")
            return (
              <g key={i}>
                <circle cx={cx} cy={Y} r={9.25} className="fill-none stroke-subtle" strokeWidth={1.5} />
                <circle cx={cx} cy={Y} r={5} className="fill-foreground" />
              </g>
            )
          if (slot === "missed")
            return <circle key={i} cx={cx} cy={Y} r={3.25} className="fill-none stroke-subtle" strokeWidth={1.5} />
          return <circle key={i} cx={cx} cy={Y} r={2} className="fill-subtle" />
        })}
      </svg>
    </div>
  )
}

export { ChartMarks, type ChartMarksProps }
