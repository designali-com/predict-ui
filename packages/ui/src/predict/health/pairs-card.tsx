"use client"

import * as React from "react"

import { cn } from "@workspace/ui/lib/utils"
import { PredictButton } from "@workspace/ui/predict/app/predict-button"
import {
  PlotDayLabels,
  PlotScaleLabel,
  WearableCard,
  WearableCardChip,
  WearableCardHead,
  WearableCardText,
  WearablePlot,
  dayX,
} from "@workspace/ui/predict/health/wearable-card"

// "Card / Pairs": readings that come as a pair, such as blood pressure from a
// home cuff. Each reading is a capsule from the lower number to the upper one;
// morning readings are filled, evening ones outlined. Dashed lines are example
// limits, never a diagnosis. A very high reading replaces the chart with one
// clear action.

type PairsCardState = "six-readings" | "one-reading" | "very-high"

type PairsCardReading = {
  label: string
  upper: number
  lower: number
  moment?: "morning" | "evening"
}

type PairsCardProps = Omit<React.ComponentProps<"div">, "children"> & {
  state?: PairsCardState
  /** The newest reading. Defaults to the last of `readings`. */
  upper?: number
  lower?: number
  unit?: React.ReactNode
  when?: React.ReactNode
  text?: React.ReactNode
  /** The chip under the head. Pass `null` to hide it. */
  chip?: React.ReactNode
  /** Readings, oldest first. */
  readings?: readonly PairsCardReading[]
  /** Example limits drawn as dashed lines, upper over lower. */
  limits?: readonly [number, number]
  /** The emergency number on the `very-high` action. */
  emergencyNumber?: string
  /** Called when the `very-high` action is pressed. */
  onCall?: () => void
}

const WEEK: PairsCardReading[] = [
  { label: "Sat", upper: 124, lower: 82, moment: "morning" },
  { label: "Sat", upper: 122, lower: 80, moment: "evening" },
  { label: "Mon", upper: 124, lower: 82, moment: "morning" },
  { label: "Mon", upper: 126, lower: 84, moment: "evening" },
  { label: "Tue", upper: 122, lower: 81, moment: "evening" },
  { label: "Today", upper: 120, lower: 80, moment: "morning" },
]

const presets: Record<PairsCardState, Pick<PairsCardProps, "when" | "text" | "chip" | "readings">> = {
  "six-readings": {
    when: "Today, 7:30 am",
    text: "120 over 80 on your home cuff. Your 6 readings this week: 118 to 126 over 78 to 84.",
    readings: WEEK,
  },
  "one-reading": {
    when: "Today, 7:30 am",
    chip: "First reading",
    text: "120 over 80 on your home cuff. One reading tells us little. You might take another this evening.",
    readings: [{ label: "Today", upper: 120, lower: 80, moment: "morning" }],
  },
  "very-high": {
    when: "Now",
    text: "180 over 96 on your home cuff. A reading like this can need care today. If this is an emergency, call 112.",
    readings: [{ label: "Now", upper: 180, lower: 96 }],
  },
}

/** 140 sits at y 24, 1.34px per mmHg. */
function pairY(v: number) {
  return 24 + (140 - v) * 1.34
}

function PairsCard({ state = "six-readings", className, ...props }: PairsCardProps) {
  const preset = presets[state]
  const {
    readings = preset.readings ?? [],
    upper = readings[readings.length - 1]?.upper ?? 0,
    lower = readings[readings.length - 1]?.lower ?? 0,
    unit = "mmHg",
    when = preset.when,
    text = preset.text,
    chip = preset.chip,
    limits = [140, 90],
    emergencyNumber = "112",
    onCall,
    ...rest
  } = props

  const veryHigh = state === "very-high"
  const n = readings.length
  const hasMoments = readings.some((r) => r.moment === "evening")

  return (
    <WearableCard data-slot="pairs-card" data-state={state} className={className} {...rest}>
      <WearableCardHead value={`${upper}/${lower}`} unit={unit} when={when} />
      {chip ? <WearableCardChip>{chip}</WearableCardChip> : null}
      {veryHigh ? (
        <p className="flex items-center gap-2 text-[14px] leading-[1.25] font-medium text-foreground">
          <span aria-hidden className="size-2.5 rounded-full bg-orange-500" />
          Very high reading
        </p>
      ) : null}
      <WearableCardText>{text}</WearableCardText>
      {veryHigh ? (
        <PredictButton block size="lg" onClick={onCall} className="mt-1 h-12 text-base">
          Call {emergencyNumber}
        </PredictButton>
      ) : (
        <>
          <WearablePlot
            height={156}
            label={`${readings
              .map((r) => `${r.label}${r.moment ? ` ${r.moment}` : ""}: ${r.upper} over ${r.lower}`)
              .join(", ")}. Dashed lines are example limits, ${limits[0]} over ${limits[1]}.`}
          >
            {limits.map((v) => (
              <g key={v}>
                <line
                  x1={0}
                  x2={300}
                  y1={pairY(v)}
                  y2={pairY(v)}
                  strokeWidth={1.2}
                  strokeDasharray="6 4"
                  className="stroke-brand/60"
                />
                <PlotScaleLabel y={pairY(v)} strong>
                  {v}
                </PlotScaleLabel>
              </g>
            ))}
            {readings.map((r, i) => {
              const cx = dayX(i, n)
              const top = pairY(r.upper)
              const bottom = pairY(r.lower)
              const newest = i === n - 1
              const outlined = r.moment === "evening" && !newest
              return (
                <g key={i}>
                  <rect
                    x={cx - (outlined ? 4.25 : 5)}
                    y={top + (outlined ? 0.75 : 0)}
                    width={outlined ? 8.5 : 10}
                    height={Math.max(10, bottom - top) - (outlined ? 1.5 : 0)}
                    rx={5}
                    strokeWidth={outlined ? 1.5 : 0}
                    className={cn(
                      newest ? "fill-brand" : outlined ? "fill-none stroke-brand/60" : "fill-brand/54"
                    )}
                  />
                  {newest ? (
                    <>
                      <text x={cx} y={top - 8} textAnchor="middle" className="fill-foreground text-[13px] font-medium">
                        {r.upper}
                      </text>
                      <text x={cx} y={bottom + 18} textAnchor="middle" className="fill-foreground text-[13px] font-medium">
                        {r.lower}
                      </text>
                    </>
                  ) : null}
                </g>
              )
            })}
            <PlotDayLabels labels={readings.map((r) => r.label)} y={150} />
          </WearablePlot>
          <div className="flex w-full flex-wrap items-center gap-x-4 gap-y-1 text-[12px] leading-[1.25] text-subtle">
            {hasMoments ? (
              <>
                <span className="inline-flex items-center gap-1.5">
                  <span aria-hidden className="h-1.5 w-3 rounded-full bg-brand/54" />
                  Morning
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span aria-hidden className="h-1.5 w-3 rounded-full border border-brand/60" />
                  Evening
                </span>
              </>
            ) : null}
            <span className="ml-auto">
              Dashed: example limits, {limits[0]} over {limits[1]}
            </span>
          </div>
        </>
      )}
    </WearableCard>
  )
}

export { PairsCard, type PairsCardProps, type PairsCardReading, type PairsCardState }
