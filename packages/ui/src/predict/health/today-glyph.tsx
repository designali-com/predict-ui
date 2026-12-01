import * as React from "react"

import { cn } from "@workspace/ui/lib/utils"

// "Header/Glyph": the small ink mark that names how a measure is drawn. It sits
// before the title of a Today tile (20px) and at the start of a metric row
// (24px). Each form has its own shape, so the list reads without colour.

type TodayGlyphForm =
  /** One reading a night against your usual (resting heart rate). */
  | "nights"
  /** Length of the night (time asleep). */
  | "night-length"
  /** Several readings stacked in a night (breathing rate). */
  | "stacked"
  /** A few spot readings (blood oxygen, spot). */
  | "spot"
  /** Change from a baseline (wrist temperature). */
  | "change"
  /** A reading every hour (hourly heart rate). */
  | "stream"
  /** A total per day (steps). */
  | "totals"
  /** An estimate made now and then (VO2 max). */
  | "estimate"
  /** Two numbers per reading (blood pressure). */
  | "pair"
  /** Readings at moments of the day (glucose, meter). */
  | "moments"
  /** A slow trend (weight). */
  | "trend"
  /** The same measure by different methods (body fat). */
  | "methods"

type TodayGlyphProps = Omit<React.ComponentProps<"svg">, "children"> & {
  form?: TodayGlyphForm
  /** 20 on a Today tile, 24 on a metric row. */
  size?: number
}

const ink = "fill-foreground"
const soft = "fill-foreground/36 dark:fill-white/36"

function shapes(form: TodayGlyphForm): React.ReactNode {
  switch (form) {
    case "nights":
      return (
        <g className={ink}>
          <circle cx={4} cy={14} r={2} />
          <circle cx={9} cy={11} r={2} />
          <circle cx={14} cy={15} r={2} />
          <circle cx={19} cy={10} r={2} />
        </g>
      )
    case "night-length":
      return (
        <>
          <rect x={2} y={10} width={20} height={4} rx={2} className={soft} />
          <rect x={2} y={10} width={14} height={4} rx={2} className={ink} />
        </>
      )
    case "stacked":
      return (
        <g className={ink}>
          {[0, 1, 2, 3].map((i) => (
            <React.Fragment key={i}>
              <rect x={2.5 + i * 5.5} y={i % 2 ? 5 : 7} width={3} height={i % 2 ? 6 : 4} rx={1.5} />
              <rect x={2.5 + i * 5.5} y={13} width={3} height={i % 2 ? 6 : 4} rx={1.5} />
            </React.Fragment>
          ))}
        </g>
      )
    case "spot":
      return (
        <g className={ink}>
          <circle cx={6} cy={15} r={2} />
          <circle cx={16} cy={10} r={2} />
        </g>
      )
    case "change":
      return (
        <>
          <rect x={0} y={11.5} width={24} height={1} className={soft} />
          <g className={ink}>
            <rect x={3} y={6} width={2} height={6} rx={1} />
            <rect x={10} y={12} width={2} height={5} rx={1} />
            <rect x={17} y={8} width={2} height={4} rx={1} />
          </g>
        </>
      )
    case "stream":
      return (
        <g className={ink}>
          {[6, 10, 5, 12, 7, 14, 9].map((h, i) => (
            <rect key={i} x={1.6 + i * 3.2} y={12 - h / 2} width={1.6} height={h} rx={0.8} />
          ))}
        </g>
      )
    case "totals":
      return (
        <g className={ink}>
          <rect x={1} y={10} width={4} height={12} rx={1} />
          <rect x={7} y={6} width={4} height={16} rx={1} />
          <rect x={13} y={12} width={4} height={10} rx={1} />
          <rect x={19} y={4} width={4} height={18} rx={1} />
        </g>
      )
    case "estimate":
      return (
        <>
          <circle cx={12} cy={12} r={6} className={soft} />
          <circle cx={12} cy={12} r={3} className={ink} />
        </>
      )
    case "pair":
      return (
        <g className={ink}>
          <rect x={3} y={4} width={4} height={14} rx={2} />
          <rect x={10} y={6} width={4} height={14} rx={2} />
          <rect x={17} y={8} width={4} height={14} rx={2} />
        </g>
      )
    case "moments":
      return (
        <>
          <circle cx={4} cy={11} r={2} className={ink} />
          <circle cx={12} cy={15} r={2} strokeWidth={1.2} className="fill-none stroke-foreground" />
          <rect x={18} y={10} width={4} height={4} className={ink} />
        </>
      )
    case "trend":
      return (
        <g className={ink}>
          {[0, 1, 2, 3, 4].map((i) => (
            <circle key={i} cx={3 + i * 4.5} cy={17 - i * 2.4} r={1.4} />
          ))}
        </g>
      )
    case "methods":
      return (
        <>
          {[6, 12, 18].map((y) => (
            <rect key={y} x={2} y={y - 0.5} width={20} height={1} className={soft} />
          ))}
          <g className={ink}>
            <circle cx={10} cy={6} r={2} />
            <circle cx={14} cy={12} r={2} />
            <circle cx={10} cy={18} r={2} />
          </g>
        </>
      )
  }
}

/** The ink mark for a form of measure. Decorative: the title next to it names the measure. */
function TodayGlyph({ form = "nights", size = 24, className, ...props }: TodayGlyphProps) {
  return (
    <svg
      aria-hidden
      data-slot="today-glyph"
      data-form={form}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      className={cn("shrink-0", className)}
      {...props}
    >
      {shapes(form)}
    </svg>
  )
}

export { TodayGlyph, type TodayGlyphForm, type TodayGlyphProps }
