import { MetricExplain, MetricStoryRow } from "@workspace/ui/predict/app/metric-charts"
import { PlotDot, WearableCard, WearablePlot } from "@workspace/ui/predict/health/wearable-card"

import { MetricPage, PageActions } from "./parts"

export const title = "Largest text"

// Figma 1039:4396: the resting heart rate page at the largest text size: the
// head stacks (58, bpm, Last night), the plot keeps only your usual band and
// last night, and the rows grow to 26 and 24px.

const NIGHTS = [
  { x: 22, y: 59.2 },
  { x: 66, y: 80.8 },
  { x: 110, y: 52 },
  { x: 154, y: 66.4 },
  { x: 198, y: 80.8 },
  { x: 242, y: 59.2 },
  { x: 286, y: 73.6 },
] as const

const HIGH = 44.8
const LOW = 95.2

function LargeNightsCard() {
  return (
    <WearableCard className="max-w-none">
      <div className="flex w-full flex-col leading-[1.25] whitespace-nowrap">
        <p className="text-[72px] font-medium tracking-[-0.02em] text-foreground">58</p>
        <p className="text-[30px] text-subtle">bpm</p>
        <p className="text-[26px] text-subtle">Last night</p>
      </div>
      <p className="w-full text-[30px] leading-[1.18] text-foreground">
        58 bpm is inside your usual range so far, 55 to 62.
      </p>
      <WearablePlot
        height={176}
        label="Seven nights, all inside your usual so far of 55 to 62. Last night 58 bpm."
      >
        <rect x={0} y={HIGH} width={304} height={LOW - HIGH} rx={10} className="fill-brand/10" />
        {[HIGH, LOW].map((y) => (
          <line
            key={y}
            x1={4}
            x2={300}
            y1={y}
            y2={y}
            strokeWidth={1.5}
            strokeDasharray="4 4"
            className="stroke-brand/60"
          />
        ))}
        <text x={6} y={34} className="fill-subtle text-[24px]">
          Your usual so far
        </text>
        <text x={312} y={HIGH} dominantBaseline="central" className="fill-foreground text-[24px] font-medium">
          62
        </text>
        <text x={312} y={LOW} dominantBaseline="central" className="fill-foreground text-[24px] font-medium">
          55
        </text>
        {NIGHTS.map((n, i) => (
          <PlotDot key={i} cx={n.x} cy={n.y} kind={i === NIGHTS.length - 1 ? "last" : "past"} />
        ))}
        <text x={238} y={160} className="fill-foreground text-[24px] font-medium">
          Last night
        </text>
      </WearablePlot>
    </WearableCard>
  )
}

export default function LargestTextScreen() {
  return (
    <MetricPage title="Resting heart rate" titleClassName="text-[44px] leading-9">
      <LargeNightsCard />
      <MetricStoryRow
        title={<span className="text-[26px]">One of the five in your Daily score</span>}
        description={<span className="text-[24px]">Inside your usual range so far.</span>}
        className="font-app"
      />
      <MetricStoryRow
        title={<span className="text-[26px]">Apple Watch</span>}
        description={<span className="text-[24px]">21 of the last 28 nights. See how sure we are.</span>}
        className="font-app"
      />
      <MetricExplain title={<span className="text-[26px]">What this measures</span>} className="font-app">
        <span className="text-[24px] leading-[1.25]">
          The heart rate your watch records when you are still and calm. It moves with sleep, heat, illness, alcohol and
          training. A watch cannot say which.
        </span>
      </MetricExplain>
      <PageActions />
    </MetricPage>
  )
}
