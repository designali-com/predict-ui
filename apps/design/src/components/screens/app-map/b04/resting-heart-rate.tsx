import { GoodToKnow, LavenderCard } from "../b01/parts"
import { FlowPage, StatusChip } from "./parts"

export const title = "Resting heart rate"

// Figma 915:680: Resting heart rate, 58 bpm, in your usual range. A line of the
// last 14 days, then Low 55, Average 58, High 62.

const POINTS: [number, number][] = [
  [8, 58.7], [30.9, 60.4], [53.8, 97.8], [76.8, 43.6], [99.7, 8], [122.6, 62.2], [145.5, 72],
  [168.5, 17.8], [191.4, 29.3], [214.3, 49.8], [237.2, 89.8], [260.2, 96], [283.1, 112], [306, 62.2],
]

function FourteenDays() {
  const last = POINTS[POINTS.length - 1]!
  return (
    <svg
      viewBox="0 0 314 120"
      className="h-[120px] w-full overflow-visible"
      role="img"
      aria-label="Resting heart rate over the last 14 days, rising and falling, ending at the latest reading."
    >
      <polyline
        points={POINTS.map(([x, y]) => `${x},${y}`).join(" ")}
        fill="none"
        strokeWidth="3"
        strokeLinejoin="round"
        strokeLinecap="round"
        className="stroke-brand dark:stroke-primary"
      />
      <circle cx={last[0]} cy={last[1]} r="5" className="fill-brand dark:fill-primary" />
    </svg>
  )
}

const TILES = [
  { label: "Low", value: "55" },
  { label: "Average", value: "58" },
  { label: "High", value: "62" },
]

export default function RestingHeartRate() {
  return (
    <FlowPage title="Resting heart rate">
      <LavenderCard className="gap-2.5">
        <p className="flex items-end gap-2 whitespace-nowrap">
          <span className="text-[56px] leading-none font-medium text-foreground tabular-nums">58</span>
          <span className="text-lg leading-none text-subtle">bpm</span>
        </p>
        <StatusChip className="w-[130px]">In your usual range</StatusChip>
        <FourteenDays />
        <div className="flex w-full justify-between text-xs text-subtle">
          <span>14 days ago</span>
          <span>Latest</span>
        </div>
      </LavenderCard>
      <div className="flex w-full gap-2.5">
        {TILES.map((tile) => (
          <div
            key={tile.label}
            className="flex min-w-0 flex-1 flex-col gap-1 rounded-[18px] border border-[#dadada] bg-tint p-3.5 dark:border-white/15"
          >
            <span className="text-xs text-subtle">{tile.label}</span>
            <span className="text-base font-medium text-foreground tabular-nums">{tile.value}</span>
          </div>
        ))}
      </div>
      <GoodToKnow>Placeholder values for design review. Not clinically reviewed.</GoodToKnow>
    </FlowPage>
  )
}
