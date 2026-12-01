import { GoodToKnow, LavenderCard, PlainPage, SuccessChip } from "./parts"

export const title = "Body fat"

// Figma 915:7020: Body fat from the home scale. 21 % in your usual range, a
// line of the last 14 days, Low 19 / Average 21 / High 23, and a note.

/** The last 14 readings, placed in the 314 × 120 chart. */
const POINTS: [number, number][] = [
  [8, 84], [32, 109], [55, 103], [78, 14], [101, 7], [124, 55], [147, 39],
  [170, 45], [193, 44], [216, 112], [239, 14], [262, 92], [285, 58], [306, 79],
]

function BodyFatLine() {
  const path = POINTS.map(([x, y], index) => `${index === 0 ? "M" : "L"}${x} ${y}`).join(" ")
  const [lastX, lastY] = POINTS[POINTS.length - 1]!
  return (
    <svg
      viewBox="0 0 314 120"
      className="h-[120px] w-full text-brand dark:text-primary"
      role="img"
      aria-label="Body fat over the last 14 days, between 19 and 23 percent"
    >
      <path d={path} fill="none" stroke="currentColor" strokeWidth={3} strokeLinejoin="round" strokeLinecap="round" />
      <circle cx={lastX} cy={lastY} r={5} fill="currentColor" />
    </svg>
  )
}

function StatTile({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex min-w-0 flex-1 flex-col gap-1 rounded-[18px] border border-[#dadada] bg-tint p-3.5 dark:border-white/10">
      <span className="text-xs leading-none text-subtle">{label}</span>
      <span className="text-base leading-tight font-medium text-foreground tabular-nums">{value}</span>
    </div>
  )
}

export default function BodyFat() {
  return (
    <PlainPage title="Body fat" back>
      <LavenderCard className="gap-2.5 p-5">
        <p className="flex items-end gap-2 leading-none">
          <span className="text-[56px] font-medium text-foreground tabular-nums">21</span>
          <span className="pb-1.5 text-lg text-subtle">%</span>
        </p>
        <SuccessChip>In your usual range</SuccessChip>
        <BodyFatLine />
        <div className="flex w-full justify-between text-xs leading-none text-subtle">
          <span>14 days ago</span>
          <span>Latest</span>
        </div>
      </LavenderCard>
      <div className="flex w-full gap-2.5">
        <StatTile label="Low" value="19" />
        <StatTile label="Average" value="21" />
        <StatTile label="High" value="23" />
      </div>
      <GoodToKnow>Placeholder values for design review. Not clinically reviewed.</GoodToKnow>
    </PlainPage>
  )
}
