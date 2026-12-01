"use client"

import * as React from "react"

import {
  LABEL_X,
  PlotDayLabels,
  PlotDot,
  PlotGridLine,
  PlotScaleLabel,
  WearableCard,
  WearableCardChip,
  WearableCardHead,
  WearableCardText,
  WearablePlot,
  dayX,
} from "@workspace/ui/predict/health/wearable-card"

// "Card / Estimate": a measure the watch estimates now and then, such as VO2
// max. One estimate a month, each in a soft column that says it is an
// estimate, not a test. Without enough outdoor walks there is no estimate, so
// the card lists related measures instead.

type EstimateCardState = "six-months" | "not-enough-walks"

type EstimateCardPoint = { label: string; value: number }

type EstimateCardRelated = { label: React.ReactNode; value: React.ReactNode }

type EstimateCardProps = Omit<React.ComponentProps<"div">, "children"> & {
  state?: EstimateCardState
  /** The newest estimate. Defaults to the last point. */
  value?: number
  unit?: React.ReactNode
  when?: React.ReactNode
  text?: React.ReactNode
  /** The chip under the head. Pass `null` to hide it. */
  chip?: React.ReactNode
  /** One estimate a month, oldest first. */
  points?: readonly EstimateCardPoint[]
  /** Scale, low to high. */
  scale?: readonly [number, number]
  /** Related measures, shown in `not-enough-walks`. */
  related?: readonly EstimateCardRelated[]
}

const SIX_MONTHS: EstimateCardPoint[] = [
  { label: "Jun", value: 41 },
  { label: "Jul", value: 41 },
  { label: "Aug", value: 40 },
  { label: "Sep", value: 42 },
  { label: "Oct", value: 41 },
  { label: "Nov", value: 42 },
]

const presets: Record<EstimateCardState, Pick<EstimateCardProps, "text" | "chip">> = {
  "six-months": {
    chip: "Estimated by the watch",
    text: "Your watch estimates VO2 max at 42, from heart rate and pace outdoors.",
  },
  "not-enough-walks": {
    text: "Your watch needs outdoor walks or runs to estimate this. These two are related, but not the same measure.",
  },
}

const TOP = 12
const BOTTOM = 128

function EstimateCard({ state = "six-months", className, ...props }: EstimateCardProps) {
  const preset = presets[state]
  const {
    points = SIX_MONTHS,
    value = points[points.length - 1]?.value ?? 0,
    unit = "ml/kg/min",
    when = "November",
    text = preset.text,
    chip = preset.chip,
    scale = [36, 48],
    related = [
      { label: "Resting heart rate", value: "58 bpm, last night" },
      { label: "Exercise minutes", value: "34 min, yesterday" },
    ],
    ...rest
  } = props

  const gradientId = `estimate-${React.useId().replace(/[^a-zA-Z0-9_-]/g, "")}`
  const empty = state === "not-enough-walks"
  const [min, max] = scale
  const mid = Math.round((min + max) / 2)
  const y = (v: number) => TOP + ((max - Math.max(min, Math.min(max, v))) / (max - min || 1)) * (BOTTOM - TOP)
  const n = points.length
  const x = (i: number) => dayX(i, n)

  return (
    <WearableCard data-slot="estimate-card" data-state={state} className={className} {...rest}>
      <WearableCardHead
        value={empty ? "No estimate" : value}
        unit={empty ? null : unit}
        when={when}
        size={empty ? "title" : "number"}
      />
      {chip ? <WearableCardChip>{chip}</WearableCardChip> : null}
      <WearableCardText>{text}</WearableCardText>
      {empty ? (
        <dl className="flex w-full flex-col">
          {related.map((r, i) => (
            <div
              key={i}
              className="flex items-baseline justify-between gap-3 border-brand/15 py-3 not-last:border-b"
            >
              <dt className="text-[15px] leading-[1.25] text-foreground">{r.label}</dt>
              <dd className="text-right text-[15px] leading-[1.25] font-medium text-foreground">{r.value}</dd>
            </div>
          ))}
        </dl>
      ) : (
        <WearablePlot
          height={166}
          label={`Watch estimates: ${points.map((p) => `${p.label} ${p.value}`).join(", ")}. Each is an estimate, not a test.`}
        >
          <defs>
            <linearGradient id={gradientId} x1="0" x2="0" y1="0" y2="1">
              <stop offset="0" style={{ stopColor: "var(--brand)", stopOpacity: 0 }} />
              <stop offset="0.5" style={{ stopColor: "var(--brand)", stopOpacity: 0.14 }} />
              <stop offset="1" style={{ stopColor: "var(--brand)", stopOpacity: 0 }} />
            </linearGradient>
          </defs>
          {[max, mid, min].map((v) => (
            <g key={v}>
              <PlotGridLine y={y(v)} />
              <PlotScaleLabel y={y(v)} x={LABEL_X + 6}>
                {v}
              </PlotScaleLabel>
            </g>
          ))}
          {points.map((p, i) => (
            <g key={i}>
              <rect x={x(i) - 14} y={y(p.value) - 30} width={28} height={60} rx={10} fill={`url(#${gradientId})`} />
              <PlotDot cx={x(i)} cy={y(p.value)} kind={i === n - 1 ? "last" : "past"} />
            </g>
          ))}
          <PlotDayLabels labels={points.map((p) => p.label)} y={156} x={x} />
        </WearablePlot>
      )}
    </WearableCard>
  )
}

export {
  EstimateCard,
  type EstimateCardPoint,
  type EstimateCardProps,
  type EstimateCardRelated,
  type EstimateCardState,
}
