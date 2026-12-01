import { SurfaceCard } from "@workspace/ui/predict/app/surface-card"

import { DesktopPage, GoodToKnow, StatTile, StatusChip } from "./parts"

export const title = "Twin / Biological age"

// Figma 903:11188: desktop biological age, 34 years ("2 years younger") with a 14-day line, actual / change / retest tiles.

const POINTS = [
  [8, 97], [81.1, 59.3], [154.2, 63.8], [227.2, 8], [300.3, 78.9], [373.4, 84.9], [446.5, 50.2],
  [519.5, 192], [592.6, 60.8], [665.7, 127.1], [738.8, 66.8], [811.8, 29.1], [884.9, 151.3], [958, 41.2],
] as const

function AgeLine() {
  const last = POINTS[POINTS.length - 1]!
  return (
    <svg
      role="img"
      aria-label="Biological age over the last 14 days"
      width={966}
      height={200}
      viewBox="0 0 966 200"
      fill="none"
      className="w-full overflow-visible text-brand dark:text-primary"
    >
      <rect y={60} width={966} height={80} rx={10} className="fill-background/40" />
      <polyline
        points={POINTS.map(([x, y]) => `${x},${y}`).join(" ")}
        stroke="currentColor"
        strokeWidth={3}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx={last[0]} cy={last[1]} r={5} fill="currentColor" />
    </svg>
  )
}

export default function TwinBiologicalAge() {
  return (
    <DesktopPage
      title="Biological age"
      aside={
        <>
          <div className="flex w-full gap-2.5">
            <StatTile label="Actual" value="36" />
            <StatTile label="Change" value="-2" />
            <StatTile label="Retest" value="Mar" />
          </div>
          <GoodToKnow>Placeholder values for design review.</GoodToKnow>
        </>
      }
    >
      <SurfaceCard tone="lavender" className="w-full items-start gap-2.5">
        <p className="flex items-end gap-2">
          <span className="text-[72px] leading-none font-medium text-foreground tabular-nums">34</span>
          <span className="text-lg leading-none text-subtle">years</span>
        </p>
        <StatusChip>2 years younger</StatusChip>
        <AgeLine />
        <div className="flex w-full justify-between text-xs leading-none text-subtle">
          <span>14 days ago</span>
          <span>Latest</span>
        </div>
      </SurfaceCard>
    </DesktopPage>
  )
}
