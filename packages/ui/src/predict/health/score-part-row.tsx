import * as React from "react"

import { cn } from "@workspace/ui/lib/utils"

// "Row/Score part": one part of the daily score in a list. Number first
// ("58 bpm, usual 55 to 62"), a small strip with your usual and last night,
// and a chevron. The whole 56px row opens the measure's page.

type ScorePartRowDirection = "in-your-usual" | "above" | "below" | "not-worn" | "waiting"

type ScorePartRowProps = Omit<React.ComponentProps<"button">, "children"> & {
  direction?: ScorePartRowDirection
  /** The measure, "Resting heart rate". */
  name?: React.ReactNode
  /** Last night's value with its unit, "58 bpm". */
  value?: string
  /** Your usual range, "55 to 62". */
  usual?: string
  /** Replaces the second line. */
  detail?: React.ReactNode
  /** Where the dot sits on the strip, 0 to 1. Each direction has a default. */
  position?: number
}

const defaultPosition: Record<ScorePartRowDirection, number> = {
  "in-your-usual": 0.43,
  above: 0.83,
  below: 0.11,
  "not-worn": 0.43,
  waiting: 0.5,
}

const word: Record<ScorePartRowDirection, string> = {
  "in-your-usual": "usual",
  above: "above",
  below: "below",
  "not-worn": "",
  waiting: "",
}

function ScorePartStrip({ direction, position }: { direction: ScorePartRowDirection; position: number }) {
  const cx = 5 + Math.min(1, Math.max(0, position)) * 62
  return (
    <svg aria-hidden width={72} height={20} viewBox="0 0 72 20" className="shrink-0">
      <rect x={0} y={4} width={72} height={12} rx={6} className="fill-foreground/14 dark:fill-white/14" />
      <rect x={21} y={4} width={30} height={12} rx={6} className="fill-[rgb(94_61_148/0.12)] dark:fill-white/14" />
      {direction === "waiting" ? (
        <rect x={30} y={9} width={12} height={2} rx={1} className="fill-subtle" />
      ) : direction === "not-worn" ? (
        <circle cx={cx} cy={10} r={4.25} className="fill-none stroke-subtle" strokeWidth={1.5} />
      ) : (
        <circle cx={cx} cy={10} r={5} className="fill-foreground" />
      )}
    </svg>
  )
}

function ScorePartRow({
  direction = "in-your-usual",
  name = "Resting heart rate",
  value = direction === "above" ? "65 bpm" : direction === "below" ? "52 bpm" : "58 bpm",
  usual = "55 to 62",
  detail,
  position,
  className,
  type = "button",
  ...props
}: ScorePartRowProps) {
  const second =
    detail ??
    (direction === "not-worn" ? (
      "No reading last night. Wear it tonight."
    ) : direction === "waiting" ? (
      "Arrives after tonight"
    ) : (
      <>
        <span className="text-foreground">{value},</span> {word[direction]} {usual}
      </>
    ))

  return (
    <button
      type={type}
      data-slot="score-part-row"
      data-direction={direction}
      className={cn(
        "flex min-h-14 w-full items-center gap-3.5 border-b border-foreground/8 p-3 text-left font-app outline-none transition-colors active:bg-foreground/5 focus-visible:ring-2 focus-visible:ring-foreground focus-visible:ring-inset dark:border-white/10",
        className
      )}
      {...props}
    >
      <span className="flex min-w-0 flex-1 flex-col gap-0.5">
        <span className="text-[15px] leading-[1.35] text-foreground">{name}</span>
        <span className="text-[13px] leading-[1.3] text-subtle">{second}</span>
      </span>
      <ScorePartStrip direction={direction} position={position ?? defaultPosition[direction]} />
      <svg
        aria-hidden
        width={6}
        height={11}
        viewBox="0 0 6 11"
        className="shrink-0 fill-none stroke-subtle"
        strokeWidth={1.25}
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M1 1l4 4.5L1 10" />
      </svg>
    </button>
  )
}

export { ScorePartRow, type ScorePartRowProps, type ScorePartRowDirection }
