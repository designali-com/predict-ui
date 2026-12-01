import * as React from "react"
import { cn } from "@workspace/ui/lib/utils"
import { VioletBackdrop } from "@workspace/ui/predict/app/app-page"
import { PredictButton } from "@workspace/ui/predict/app/predict-button"
import { SurfaceCard } from "@workspace/ui/predict/app/surface-card"

import { DesktopScreen } from "../../desktop-screen"
import { DesktopDock, StatusChip, TopNav } from "../b01/parts"

// Shared parts of the "Reference layouts > Desktop views" frames, batch b08.
// The page chrome, cards and fields come from b01 (read-only); this file adds the
// action row, the centred notice page (Quick log notifications, "Still at the lab")
// and the 14-day trend card.

export {
  DesktopDock,
  DesktopPage,
  GoodToKnow,
  RingCard,
  RowsCard,
  StatTile,
  SwitchRow,
  TintField,
} from "../b01/parts"

/** The actions under the main column: a violet glass pill, then an optional lavender one. */
export function Actions({ primary, secondary }: { primary: React.ReactNode; secondary?: React.ReactNode }) {
  return (
    <div className="flex items-start gap-3">
      <PredictButton className="px-6">{primary}</PredictButton>
      {secondary ? (
        <PredictButton variant="soft" className="px-6">
          {secondary}
        </PredictButton>
      ) : null}
    </div>
  )
}

/** The 120px lavender circle holding a 52px line icon. */
function NoticeIcon({ children }: { children: React.ReactNode }) {
  return (
    <span
      aria-hidden="true"
      className="flex size-[120px] shrink-0 items-center justify-center rounded-full bg-lavender text-brand dark:text-primary [&_svg]:size-[52px] [&_svg]:stroke-[1.25]"
    >
      {children}
    </span>
  )
}

/**
 * A full-width notice under the top navigation: a spacer, the icon circle, a 28px
 * title and a grey line, centred; then optional actions on the left.
 */
export function NoticePage({
  icon,
  title,
  text,
  spacer = 200,
  actions,
  dock,
}: {
  icon: React.ReactNode
  title: React.ReactNode
  text: React.ReactNode
  /** Space above the icon, inside the column that starts 179px down. */
  spacer?: number
  actions?: React.ReactNode
  dock?: React.ComponentProps<typeof DesktopDock>["active"]
}) {
  return (
    <DesktopScreen>
      <VioletBackdrop variant="fade" fadeHeight={289} />
      <TopNav />
      <main className="absolute top-[179px] left-[47px] flex w-[1826px] flex-col gap-5 pb-6">
        <div className="flex w-full flex-col items-center gap-3.5 text-center" style={{ paddingTop: spacer + 14 }}>
          <NoticeIcon>{icon}</NoticeIcon>
          <h1 className="text-[28px] leading-[34px] font-medium text-foreground">{title}</h1>
          <p className="text-base leading-[22px] text-subtle">{text}</p>
        </div>
        {actions}
      </main>
      {dock ? <DesktopDock active={dock} /> : null}
    </DesktopScreen>
  )
}

/** A 966 × 200 line over the last 14 days, the newest reading a dot. */
function TrendLine({ values, label }: { values: number[]; label: string }) {
  const width = 966
  const height = 200
  const min = Math.min(...values)
  const max = Math.max(...values)
  const x = (i: number) => 4 + (i * (width - 8)) / (values.length - 1)
  const y = (v: number) => height - 10 - ((v - min) / (max - min || 1)) * (height - 20)
  const points = values.map((v, i) => `${x(i)},${y(v)}`).join(" ")
  const last = values.length - 1
  return (
    <svg
      role="img"
      aria-label={label}
      width={width}
      height={height}
      viewBox={`0 0 ${width} ${height}`}
      className="max-w-full text-brand dark:text-primary"
    >
      <polyline points={points} fill="none" stroke="currentColor" strokeWidth={2.5} strokeLinejoin="round" />
      <circle cx={x(last)} cy={y(values[last]!)} r={5} fill="currentColor" />
    </svg>
  )
}

/** The lavender trend card: a 72px value and unit, a status chip, the line and its two dates. */
export function TrendCard({
  value,
  unit,
  status,
  values,
  label,
  className,
}: {
  value: string
  unit: string
  status: React.ReactNode
  values: number[]
  label: string
  className?: string
}) {
  return (
    <SurfaceCard tone="lavender" padding="md" className={cn("w-full gap-2.5", className)}>
      <p className="flex items-end gap-2 leading-none">
        <span className="text-[72px] font-medium text-foreground tabular-nums">{value}</span>
        <span className="text-lg text-subtle">{unit}</span>
      </p>
      <span className="self-start">
        <StatusChip>{status}</StatusChip>
      </span>
      <TrendLine values={values} label={label} />
      <div className="flex w-full justify-between text-xs leading-none text-subtle">
        <span>14 days ago</span>
        <span>Latest</span>
      </div>
    </SurfaceCard>
  )
}
