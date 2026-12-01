import { SurfaceCard } from "@workspace/ui/predict/app"
import { DesktopPage, GoodToKnow, ToneChip, WideLayout } from "./parts"

export const title = "Today / Metric detail"

// Figma 903:10937: resting heart rate 58 bpm, in the usual range, a 14-day line and low / average / high.
const DAYS = [55.6, 58.4, 58.7, 59.6, 56.3, 57.2, 58.8, 55.9, 57.3, 54.9, 55.2, 55.0, 54.9, 59.5]
const STATS = [
  { label: "Low", value: "55" },
  { label: "Average", value: "58" },
  { label: "High", value: "62" },
]

function TrendLine() {
  const width = 966
  const height = 200
  const min = 54
  const max = 61
  const x = (i: number) => 4 + (i * (width - 8)) / (DAYS.length - 1)
  const y = (v: number) => height - 10 - ((v - min) / (max - min)) * (height - 20)
  const points = DAYS.map((v, i) => `${x(i)},${y(v)}`).join(" ")
  const last = DAYS.length - 1
  return (
    <svg
      role="img"
      aria-label="Resting heart rate over the last 14 days"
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

export default function TodayMetricDetail() {
  return (
    <DesktopPage>
      <WideLayout
        title="Resting heart rate"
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
            <GoodToKnow>Placeholder values for design review.</GoodToKnow>
          </>
        }
      >
        <SurfaceCard tone="lavender" padding="md" className="w-full gap-2.5">
          <p className="flex items-end gap-2 leading-none">
            <span className="text-[72px] font-medium text-foreground tabular-nums">58</span>
            <span className="text-lg text-subtle">bpm</span>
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
