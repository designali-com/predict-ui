import { SurfaceCard } from "@workspace/ui/predict/app"

import { DesktopPage, GoodToKnow, WideLayout } from "./parts"
import { ToneChip } from "../b03/parts"

export const title = "Wearable: Glucose / General glucose"

// Figma 903:20404: general glucose 96 mg/dL, in your usual range, a 14-day line, and low 82 / average 96 / high 118.
const DAYS = [91, 95, 97, 103, 85, 90, 109, 92, 103, 105, 101, 101, 103, 84]
const STATS = [
  { label: "Low", value: "82" },
  { label: "Average", value: "96" },
  { label: "High", value: "118" },
]

function TrendLine() {
  const width = 966
  const height = 200
  const min = 82
  const max = 112
  const x = (i: number) => 4 + (i * (width - 8)) / (DAYS.length - 1)
  const y = (v: number) => height - 10 - ((v - min) / (max - min)) * (height - 20)
  const points = DAYS.map((v, i) => `${x(i)},${y(v)}`).join(" ")
  const last = DAYS.length - 1
  return (
    <svg
      role="img"
      aria-label="General glucose over the last 14 days"
      width={width}
      height={height}
      viewBox={`0 0 ${width} ${height}`}
      className="text-brand dark:text-primary"
    >
      <polyline points={points} fill="none" stroke="currentColor" strokeWidth={2.5} strokeLinejoin="round" />
      <circle cx={x(last)} cy={y(DAYS[last]!)} r={5} fill="currentColor" />
    </svg>
  )
}

export default function WearableGlucoseGeneralGlucose() {
  return (
    <DesktopPage>
      <WideLayout
        title="General glucose"
        side={
          <>
            <div className="flex w-full gap-2.5">
              {STATS.map((stat) => (
                <div
                  key={stat.label}
                  className="flex min-w-0 flex-1 flex-col gap-1 rounded-[18px] border border-black/15 bg-tint p-3.5 dark:border-white/15"
                >
                  <span className="text-xs leading-none text-subtle">{stat.label}</span>
                  <span className="text-base leading-none font-medium text-foreground tabular-nums">{stat.value}</span>
                </div>
              ))}
            </div>
            <GoodToKnow>Placeholder values for design review. Not clinically reviewed.</GoodToKnow>
          </>
        }
      >
        <SurfaceCard tone="lavender" padding="md" className="w-full gap-2.5">
          <p className="flex items-end gap-2 leading-none">
            <span className="text-[72px] font-medium text-foreground tabular-nums">96</span>
            <span className="text-lg text-subtle">mg/dL</span>
          </p>
          <ToneChip className="self-start">In your usual range</ToneChip>
          <TrendLine />
          <div className="flex w-full justify-between text-xs leading-none text-subtle">
            <span>14 days ago</span>
            <span>Latest</span>
          </div>
        </SurfaceCard>
      </WideLayout>
    </DesktopPage>
  )
}
