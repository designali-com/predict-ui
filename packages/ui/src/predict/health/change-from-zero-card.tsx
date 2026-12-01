import * as React from "react"

import {
  PlotDayLabels,
  PlotDot,
  PlotOpenRing,
  PlotScaleLabel,
  WearableCard,
  WearableCardHead,
  WearableCardText,
  WearablePlot,
  dayX,
} from "@workspace/ui/predict/health/wearable-card"

// "Card / Change from zero": a measure the watch reports as a change from its
// own baseline, such as wrist temperature. Each night is a stem from the zero
// line to that night's change. Until the watch has set its baseline, the card
// counts the nights instead.

type ChangeFromZeroCardState = "usual" | "baseline-not-ready" | "missed-night"

type ChangeFromZeroCardProps = Omit<React.ComponentProps<"div">, "children"> & {
  state?: ChangeFromZeroCardState
  /** Last night's change. */
  value?: number
  unit?: React.ReactNode
  when?: React.ReactNode
  text?: React.ReactNode
  /** Seven nights of change, oldest first. `null` is a night with no reading. */
  nights?: readonly (number | null)[]
  days?: readonly string[]
  /** How far the scale reaches above and below zero. */
  limit?: number
  /** Nights the watch has, and about how many it needs, for `baseline-not-ready`. */
  progress?: { done: number; total: number }
}

const DAYS = ["T", "F", "S", "S", "M", "T", "Last night"] as const

const presets: Record<ChangeFromZeroCardState, Pick<ChangeFromZeroCardProps, "text" | "nights">> = {
  usual: {
    text: "Your wrist ran 0.1 °C above your watch’s own baseline.",
    nights: [-0.1, 0.22, 0, 0.1, -0.2, 0.1, 0.1],
  },
  "baseline-not-ready": {
    text: "Your watch is still setting its own baseline. It shows no change until then.",
    nights: [],
  },
  "missed-night": {
    text: "Your wrist ran 0.1 °C above your watch’s own baseline. Saturday has no reading.",
    nights: [-0.1, 0.22, null, 0.1, -0.2, 0.1, 0.1],
  },
}

const ZERO_Y = 76
const SPAN = 56

function signed(v: number) {
  const s = Math.abs(v).toFixed(1)
  return v > 0 ? `+${s}` : v < 0 ? `-${s}` : "0"
}

function ChangeFromZeroCard({ state = "usual", className, ...props }: ChangeFromZeroCardProps) {
  const preset = presets[state]
  const {
    value = 0.1,
    unit = "°C, wrist",
    when = "Last night",
    text = preset.text,
    nights = preset.nights ?? [],
    days = DAYS,
    limit = 0.5,
    progress = { done: 3, total: 5 },
    ...rest
  } = props

  const notReady = state === "baseline-not-ready"
  const y = (v: number) => ZERO_Y - (Math.max(-limit, Math.min(limit, v)) / limit) * SPAN
  const n = nights.length
  let last = -1
  nights.forEach((v, i) => {
    if (v !== null) last = i
  })

  return (
    <WearableCard data-slot="change-from-zero-card" data-state={state} className={className} {...rest}>
      <WearableCardHead
        value={notReady ? "Not ready" : signed(value)}
        unit={notReady ? null : unit}
        when={when}
        size={notReady ? "title" : "number"}
      />
      <WearableCardText>{text}</WearableCardText>
      {notReady ? (
        <div className="flex w-full items-center gap-4">
          <div role="img" aria-label={`${progress.done} of about ${progress.total} nights`} className="shrink-0">
            <svg aria-hidden width={progress.total * 24 - 4} height={20} viewBox={`0 0 ${progress.total * 24 - 4} 20`} className="block">
              {Array.from({ length: progress.total }, (_, i) =>
                i < progress.done ? (
                  <circle key={i} cx={10 + i * 24} cy={10} r={7} className="fill-brand/60" />
                ) : (
                  <PlotOpenRing key={i} cx={10 + i * 24} cy={10} r={6.4} />
                )
              )}
            </svg>
          </div>
          <p className="min-w-0 text-[13px] leading-[1.25] text-subtle">
            {progress.done} of about {progress.total} nights, set by the watch
          </p>
        </div>
      ) : (
        <WearablePlot
          height={166}
          label={`Change from your watch’s own baseline, last ${n} nights: ${nights
            .map((v, i) => `${days[i] ?? `Night ${i + 1}`} ${v === null ? "no reading" : signed(v)}`)
            .join(", ")}.`}
        >
          <text x={4} y={8} className="fill-subtle">
            0 is your watch’s own baseline
          </text>
          <line x1={0} x2={296} y1={ZERO_Y} y2={ZERO_Y} strokeWidth={1.5} className="stroke-brand/50" />
          <PlotScaleLabel y={ZERO_Y - SPAN}>{signed(limit)}</PlotScaleLabel>
          <PlotScaleLabel y={ZERO_Y} strong>
            0
          </PlotScaleLabel>
          <PlotScaleLabel y={ZERO_Y + SPAN}>{signed(-limit)}</PlotScaleLabel>
          {nights.map((v, i) => {
            const cx = dayX(i, n)
            if (v === null) return <PlotOpenRing key={i} cx={cx} cy={ZERO_Y + SPAN + 2} />
            return (
              <g key={i}>
                <line x1={cx} x2={cx} y1={ZERO_Y} y2={y(v)} strokeWidth={3} strokeLinecap="round" className="stroke-brand/40" />
                <PlotDot cx={cx} cy={y(v)} kind={i === last ? "last" : "past"} />
              </g>
            )
          })}
          <PlotDayLabels labels={days} y={160} />
        </WearablePlot>
      )}
    </WearableCard>
  )
}

export { ChangeFromZeroCard, type ChangeFromZeroCardProps, type ChangeFromZeroCardState }
