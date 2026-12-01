import * as React from "react"

import { cn } from "@workspace/ui/lib/utils"

// "Chart/Marker range": a lab result against the range printed by the lab.
// The band says whose range it is. The newest dot carries a ring in its
// severity colour and the severity word. Earlier results are dots with no line:
// a filled dot is the same lab, an open ring is another lab.

type MarkerSeverity = "normal" | "mild" | "moderate" | "severe" | "extreme"

const severityWord: Record<MarkerSeverity, string> = {
  normal: "Normal",
  mild: "Mild",
  moderate: "Moderate",
  severe: "Severe",
  extreme: "Extreme",
}

/** Text colour of the severity word, readable on the lavender card in both themes. */
const severityInk: Record<MarkerSeverity, string> = {
  normal: "text-[#006025] dark:text-[#05df72]",
  mild: "text-[#765a00] dark:text-[#fdc700]",
  moderate: "text-[#7a3d00] dark:text-[#ffb86a]",
  severe: "text-[#851a00] dark:text-[#ff8a65]",
  extreme: "text-[#83000b] dark:text-[#ff6467]",
}

/** Fill of the severity dot and ring. */
const severityFill: Record<MarkerSeverity, string> = {
  normal: "bg-[#00c950]",
  mild: "bg-[#f0b100]",
  moderate: "bg-[#ff8904]",
  severe: "bg-[#ff5a1f]",
  extreme: "bg-[#e7000b]",
}

type SeverityChipProps = Omit<React.ComponentProps<"span">, "children"> & {
  severity?: MarkerSeverity
  label?: React.ReactNode
}

/** "Severity chip": a dot and the severity word. Severity comes from the server. */
function SeverityChip({ severity = "normal", label, className, ...props }: SeverityChipProps) {
  return (
    <span
      data-slot="severity-chip"
      data-severity={severity}
      className={cn(
        "inline-flex shrink-0 items-center gap-1.5 rounded-full bg-foreground/8 px-2.5 py-[5px] font-app text-[13px] leading-[1.3] whitespace-nowrap dark:bg-white/10",
        severityInk[severity],
        className
      )}
      {...props}
    >
      <span aria-hidden className={cn("size-2 shrink-0 rounded-full", severityFill[severity])} />
      {label ?? severityWord[severity]}
    </span>
  )
}

type MarkerEarlierResult = {
  value: number
  /** From another lab: drawn as an open ring, its range not shown. */
  otherLab?: boolean
}

type MarkerRangeChartProps = Omit<React.ComponentProps<"div">, "children"> & {
  severity?: MarkerSeverity
  /** The newest result. */
  value?: number
  unit?: string
  /** The lab's printed range. */
  low?: number
  high?: number
  /** The ends of the track. Values beyond sit at the end. */
  scaleMin?: number
  scaleMax?: number
  lab?: string
  /** The report date. */
  date?: string
  /** Earlier results. Two or more dates in total draws them as dots. */
  earlier?: MarkerEarlierResult[]
  /** Show the severity word over the newest dot. The marker card shows a chip instead. */
  showSeverityLabel?: boolean
  /** Show the notes that explain filled dots and open rings. */
  showLegend?: boolean
  /** Show "6.90 is beyond the chart's range" under the track when it is. */
  showBeyondNote?: boolean
  /** Formats the axis and values. */
  format?: (n: number) => string
}

function MarkerRangeChart({
  severity = "normal",
  value = 3.4,
  unit = "mmol/L",
  low = 2.0,
  high = 4.1,
  scaleMin = 0,
  scaleMax = 6,
  lab = "City Lab",
  date = "12 Nov",
  earlier = [],
  showSeverityLabel = true,
  showLegend = true,
  showBeyondNote = false,
  format = (n) => n.toFixed(1),
  className,
  ...props
}: MarkerRangeChartProps) {
  const span = scaleMax - scaleMin || 1
  const t = (v: number) => Math.min(1, Math.max(0, (v - scaleMin) / span))
  // Positions inside the track, which runs from 8px to the width less 8px.
  const at = (v: number) => `calc(8px + (100% - 16px) * ${t(v)})`
  const beyond = value > scaleMax || value < scaleMin
  const pos = t(value)
  const word = severity === "extreme" && beyond ? "Extreme, beyond the chart" : severityWord[severity]
  const hasEarlier = earlier.some((e) => !e.otherLab)
  const hasOther = earlier.some((e) => e.otherLab)

  const aria =
    `${format(value)} ${unit}, ${severityWord[severity]}. Lab range ${format(low)} to ${format(high)}, ${lab}, ${date}.` +
    (earlier.length ? ` Earlier: ${earlier.map((e) => `${format(e.value)}${e.otherLab ? " from another lab" : ""}`).join(", ")}.` : "")

  return (
    <div data-slot="marker-range-chart" data-severity={severity} className={cn("w-full font-app", className)} {...props}>
      <div role="img" aria-label={aria} className="relative h-14 w-full">
        <p aria-hidden className="absolute top-0 left-0 text-[13px] leading-[1.3] whitespace-nowrap text-subtle">
          Lab range, {lab}, {date}
        </p>
        {showSeverityLabel ? (
          <p
            aria-hidden
            className={cn("absolute top-1 text-[13px] leading-[1.3] whitespace-nowrap", severityInk[severity])}
            style={
              pos > 0.8
                ? { right: 0 }
                : { left: at(value), transform: "translateX(-50%)" }
            }
          >
            {word}
          </p>
        ) : null}
        <div aria-hidden className="absolute inset-x-2 top-6 h-2.5 rounded-[5px] bg-foreground/14 dark:bg-white/14" />
        <div
          aria-hidden
          className="absolute top-6 h-2.5 rounded-[5px] bg-[rgb(94_61_148/0.18)] dark:bg-white/20"
          style={{ left: at(low), width: `calc((100% - 16px) * ${t(high) - t(low)})` }}
        />
        {[low, high].map((v) => (
          <p
            key={v}
            aria-hidden
            className="absolute top-[38px] -translate-x-1/2 text-[13px] leading-[1.3] text-subtle tabular-nums"
            style={{ left: at(v) }}
          >
            {format(v)}
          </p>
        ))}
        {earlier.map((e, i) => (
          <span
            key={i}
            aria-hidden
            className={cn(
              "absolute top-[24.5px] size-[9px] -translate-x-1/2 rounded-full",
              e.otherLab ? "border-[1.5px] border-subtle bg-transparent" : "bg-subtle"
            )}
            style={{ left: at(e.value) }}
          />
        ))}
        <span
          aria-hidden
          className={cn("absolute top-[21px] size-4 -translate-x-1/2 rounded-full p-0.5", severityFill[severity])}
          style={{ left: beyond ? "calc(100% - 14px)" : at(value) }}
        >
          <span className="block size-full rounded-full bg-foreground" />
        </span>
      </div>
      {showBeyondNote && beyond ? (
        <p className="-mt-0.5 text-right text-[13px] leading-[1.3] text-subtle">
          {format(value)} is beyond the chart’s range
        </p>
      ) : null}
      {showLegend && earlier.length ? (
        <div className="text-[13px] leading-[1.3] text-subtle">
          {hasEarlier ? <p>Filled dot: earlier {lab} result.</p> : null}
          {hasOther ? <p>Open ring: another lab, range not shown.</p> : null}
        </div>
      ) : null}
    </div>
  )
}

export {
  MarkerRangeChart,
  SeverityChip,
  severityInk,
  severityWord,
  type MarkerRangeChartProps,
  type MarkerSeverity,
  type MarkerEarlierResult,
  type SeverityChipProps,
}
