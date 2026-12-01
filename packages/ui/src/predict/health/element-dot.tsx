import * as React from "react"

import { cn } from "@workspace/ui/lib/utils"

// "Element/Dot": one night's mark on a chart. `ElementDotMark` draws it inside
// your own <svg>; `ElementDot` draws it on its own, 24px square.

type ElementDotKind =
  /** A night with a reading. 8px ink dot. */
  | "reading"
  /** The latest reading: 10px dot inside a 20px halo ring. */
  | "last-reading"
  /** No reading for this night: 8px open ring. */
  | "missed"
  /** An older reading: 8px dot in the secondary text colour. */
  | "earlier"
  /** An estimate: dot inside a dashed ring. */
  | "soft-edge"
  /** Below the chart's scale: a down chevron and the value. */
  | "off-scale"
  /** Above the chart's scale: an up chevron and the value. */
  | "off-scale-above"
  /** A night still to come, or before the baseline: 4px dot. */
  | "not-yet"

type ElementDotMarkProps = Omit<React.ComponentProps<"g">, "children"> & {
  kind?: Exclude<ElementDotKind, "off-scale" | "off-scale-above">
  cx?: number
  cy?: number
}

/** The mark as SVG, centred on `cx`/`cy`. For dots inside a chart. */
function ElementDotMark({ kind = "reading", cx = 12, cy = 12, className, ...props }: ElementDotMarkProps) {
  return (
    <g data-slot="element-dot-mark" data-kind={kind} className={className} {...props}>
      {kind === "reading" ? <circle cx={cx} cy={cy} r={4} className="fill-foreground" /> : null}
      {kind === "last-reading" ? (
        <>
          <circle cx={cx} cy={cy} r={9.25} className="fill-foreground/5 stroke-subtle" strokeWidth={1.5} />
          <circle cx={cx} cy={cy} r={5} className="fill-foreground" />
        </>
      ) : null}
      {kind === "missed" ? (
        <circle cx={cx} cy={cy} r={3.25} className="fill-none stroke-subtle" strokeWidth={1.5} />
      ) : null}
      {kind === "earlier" ? <circle cx={cx} cy={cy} r={4} className="fill-subtle" /> : null}
      {kind === "soft-edge" ? (
        <>
          <circle
            cx={cx}
            cy={cy}
            r={7.25}
            className="fill-none stroke-subtle"
            strokeWidth={1.5}
            strokeDasharray="2 2"
          />
          <circle cx={cx} cy={cy} r={4} className="fill-foreground" />
        </>
      ) : null}
      {kind === "not-yet" ? <circle cx={cx} cy={cy} r={2} className="fill-subtle" /> : null}
    </g>
  )
}

type ElementDotProps = Omit<React.ComponentProps<"span">, "children"> & {
  kind?: ElementDotKind
  /** The value shown next to an off-scale chevron. */
  value?: React.ReactNode
}

const defaultLabels: Record<ElementDotKind, string> = {
  reading: "Reading",
  "last-reading": "Last reading",
  missed: "No reading this night",
  earlier: "Earlier reading",
  "soft-edge": "Estimated reading",
  "off-scale": "Below the chart's scale",
  "off-scale-above": "Above the chart's scale",
  "not-yet": "Not yet",
}

/** One mark on its own, with an accessible name ("58 bpm on Tue 24 Nov"). */
function ElementDot({ kind = "reading", value = "88%", className, "aria-label": ariaLabel, ...props }: ElementDotProps) {
  const label = ariaLabel ?? defaultLabels[kind]
  if (kind === "off-scale" || kind === "off-scale-above") {
    const up = kind === "off-scale-above"
    return (
      <span
        role="img"
        aria-label={label}
        data-slot="element-dot"
        data-kind={kind}
        className={cn("inline-flex h-6 items-center gap-1 font-app text-[13px] leading-[1.3] text-subtle", className)}
        {...props}
      >
        <svg aria-hidden width={10} height={6} viewBox="0 0 10 6" className="shrink-0 fill-foreground">
          <path d={up ? "M5 0 10 6H0Z" : "M0 0h10L5 6Z"} />
        </svg>
        <span aria-hidden>{value}</span>
      </span>
    )
  }
  return (
    <span
      role="img"
      aria-label={label}
      data-slot="element-dot"
      data-kind={kind}
      className={cn("inline-flex size-6 shrink-0", className)}
      {...props}
    >
      <svg aria-hidden width={24} height={24} viewBox="0 0 24 24">
        <ElementDotMark kind={kind} />
      </svg>
    </span>
  )
}

export { ElementDot, ElementDotMark, type ElementDotKind, type ElementDotMarkProps, type ElementDotProps }
