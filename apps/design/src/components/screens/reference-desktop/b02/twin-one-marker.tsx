import { StatusChip } from "@workspace/ui/predict/app/clinician"
import { ReportStat } from "@workspace/ui/predict/app/report"
import { SurfaceCard } from "@workspace/ui/predict/app/surface-card"

import { DesktopPage, GoodToKnow, SplitLayout } from "./parts"

export const title = "Twin / One marker"

// Readings over the last 14 days, drawn in the 966 × 200 chart box.
const POINTS: [number, number][] = [
  [8, 143.7], [81.1, 54.8], [154.2, 94], [227.2, 166.4], [300.3, 172.4], [373.4, 192], [446.5, 157.3],
  [519.5, 92.5], [592.6, 119.6], [665.7, 179.9], [738.8, 92.5], [811.8, 8], [884.9, 11], [958, 97],
]

// Figma 903:11474: Vitamin D on desktop. 31 ng/mL "Within range", a 14-day line over the usual band, Low / High / Last tiles and a note.
export default function TwinOneMarker() {
  const last = POINTS[POINTS.length - 1]!
  return (
    <DesktopPage>
      <SplitLayout
        title="Vitamin D"
        side={
          <>
            <div className="flex w-full items-start gap-2.5">
              <ReportStat label="Low" value="20" valueClassName="text-base font-medium" />
              <ReportStat label="High" value="50" valueClassName="text-base font-medium" />
              <ReportStat label="Last" value="Jan" valueClassName="text-base font-medium" />
            </div>
            <GoodToKnow>Placeholder values for design review.</GoodToKnow>
          </>
        }
      >
        <SurfaceCard tone="lavender" padding="md" className="w-full items-start gap-2.5">
          <p className="flex items-end gap-2 whitespace-nowrap">
            <span className="text-[72px] leading-none font-medium tabular-nums">31</span>
            <span className="text-lg text-subtle">ng/mL</span>
          </p>
          <StatusChip className="text-[#268c59] dark:text-emerald-400">Within range</StatusChip>
          <svg
            role="img"
            aria-label="Vitamin D over the last 14 days, inside the usual range"
            width={966}
            height={200}
            viewBox="0 0 966 200"
            className="shrink-0 overflow-visible"
          >
            <rect x={0} y={60} width={966} height={80} rx={10} className="fill-background/50" />
            <polyline
              points={POINTS.map(([x, y]) => `${x},${y}`).join(" ")}
              fill="none"
              strokeWidth={3}
              strokeLinecap="round"
              strokeLinejoin="round"
              className="stroke-brand dark:stroke-primary"
            />
            <circle cx={last[0]} cy={last[1]} r={5} className="fill-brand dark:fill-primary" />
          </svg>
          <div className="flex w-full justify-between text-xs text-subtle">
            <span>14 days ago</span>
            <span>Latest</span>
          </div>
        </SurfaceCard>
      </SplitLayout>
    </DesktopPage>
  )
}
