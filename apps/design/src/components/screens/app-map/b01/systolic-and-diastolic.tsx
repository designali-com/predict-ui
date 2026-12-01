import { GoodToKnow, LavenderCard, MeasuresPage } from "./parts"

export const title = "Systolic and diastolic"

// Figma 915:5852: Systolic and diastolic, 120/80 mmHg, in your usual range.
// A line of the last 14 days, then Low 108/70, Average 120/80, High 132/86.

const POINTS: [number, number][] = [
  [7, 88], [31, 103], [77, 11], [99, 8], [121, 29], [145, 92], [169, 88],
  [191, 113], [214, 9], [236, 77], [260, 83], [283, 16], [306, 40],
]

function FourteenDays() {
  const last = POINTS[POINTS.length - 1]!
  return (
    <svg
      viewBox="0 0 314 120"
      className="h-[120px] w-full overflow-visible"
      role="img"
      aria-label="Systolic readings over the last 14 days, rising and falling, ending at the latest reading."
    >
      <polyline
        points={POINTS.map(([x, y]) => `${x},${y}`).join(" ")}
        fill="none"
        strokeWidth="2.5"
        strokeLinejoin="round"
        strokeLinecap="round"
        className="stroke-brand dark:stroke-primary"
      />
      <circle cx={last[0]} cy={last[1]} r="5" className="fill-brand dark:fill-primary" />
    </svg>
  )
}

const TILES = [
  { label: "Low", value: "108/70" },
  { label: "Average", value: "120/80" },
  { label: "High", value: "132/86" },
]

export default function SystolicAndDiastolic() {
  return (
    <MeasuresPage title="Systolic and diastolic">
      <LavenderCard className="gap-2.5">
        <p className="flex items-end gap-2 whitespace-nowrap">
          <span className="text-[56px] leading-none font-medium text-foreground tabular-nums">120/80</span>
          <span className="text-lg leading-none text-subtle">mmHg</span>
        </p>
        <span className="inline-flex h-7 w-[130px] items-center justify-center rounded-full bg-lavender px-3 text-xs leading-5 text-[#268c59] shadow-[inset_0_-1px_8px_rgb(0_0_0/0.1)] dark:bg-white/10 dark:text-emerald-400">
          In your usual range
        </span>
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
    </MeasuresPage>
  )
}
