import * as React from "react"

import { GlassCard } from "@workspace/ui/components/liquid-glass/glass-card"
import { PageLead, PageTitle, StatusBar, VioletBackdrop } from "@workspace/ui/predict/app/app-page"
import { cn } from "@workspace/ui/lib/utils"

import { Screen } from "../../screen"

// Shared parts of reference phone batch 03. Most frames here repeat the app
// map's: the Today screen with the week on the ring (app-map b12 / b13), the
// Twin page with its glass panel and the menu dock (app-map b01 / b02 / b03)
// and the set-up fields (app-map b06). They are imported read-only from there.
// Built here: the "Start" page (centred title over the violet glow, the note
// in white at the bottom), the collecting gauge and the connected-source row.

export { CardHead, MarkerList, TwinCard, type Marker } from "../../app-map/b01/parts"
export { SecondaryAction, SheetOption, StateBody, TwinPage } from "../../app-map/b02/parts"
export { FactCard, GlassPanel, GoodToKnow, MenuDock, PanelScene } from "../../app-map/b03/parts"
export { SetupDate, SetupSelect } from "../../app-map/b06/parts"
export { TodayPage, TodayCard } from "../../app-map/b12/parts"
export {
  AgeChips,
  AllMetricsCard,
  AppointmentNote,
  FamilyCard,
  GlassPanel as TodayPanel,
  MenuCard,
  OpenArrow,
  PanelHeading,
  StreakRing,
  TodayScreen,
  TrendsCard,
} from "../../app-map/b13/parts"

/** The Apple logo beside each connected source. */
export const APPLE_LOGO = "/app/reference-phone/b03/apple-logo.svg"

/* -------------------------------------------------------------------------- */
/* Start pages                                                                 */
/* -------------------------------------------------------------------------- */

/**
 * A "Start" page: the violet glow, a centred 40px title at y = 112 and its
 * lead at y = 215, the content, and the white note over the glow at y = 724.
 */
export function StartPage({
  title,
  lead,
  titleWidth = 248,
  children,
}: {
  title: React.ReactNode
  lead: React.ReactNode
  titleWidth?: number
  children: React.ReactNode
}) {
  return (
    <Screen>
      <VioletBackdrop />
      <StatusBar />
      <PageTitle
        className="absolute top-[112px] left-1/2 -translate-x-1/2 text-center text-[40px] leading-[1.1] font-normal"
        style={{ width: titleWidth }}
      >
        {title}
      </PageTitle>
      <PageLead className="absolute top-[215px] left-1/2 w-[313px] -translate-x-1/2 text-center text-base text-foreground">
        {lead}
      </PageLead>
      {children}
      <p className="absolute top-[724px] left-1/2 w-[190px] -translate-x-1/2 text-center text-sm leading-5 text-white">
        Your score starts once we know what is normal for you.
      </p>
    </Screen>
  )
}

/** The 381px glass card of a Start page: lavender at 20%, the violet inner glow. */
export function StartCard({ className, ...props }: React.ComponentProps<typeof GlassCard>) {
  return (
    <GlassCard
      tint={0.55}
      className={cn(
        "absolute left-1/2 flex w-[381px] -translate-x-1/2 flex-col rounded-[40px] bg-lavender/20 p-[30px] shadow-[inset_0_0_30px_rgb(66_0_128/0.2)]",
        className
      )}
      {...props}
    />
  )
}

const SEGMENTS = 22

/** The collecting gauge: 22 rounded strokes round the ring, the filled ones violet, the percent inside. */
export function CollectingGauge({ percent }: { percent: number }) {
  const filled = Math.round((percent / 100) * SEGMENTS)
  return (
    <div
      role="progressbar"
      aria-label="Learning your normal"
      aria-valuenow={percent}
      aria-valuemin={0}
      aria-valuemax={100}
      className="relative size-[243px] shrink-0"
    >
      <svg viewBox="0 0 243 243" className="size-full" aria-hidden>
        {Array.from({ length: SEGMENTS }, (_, index) => {
          const angle = ((index + 0.5) / SEGMENTS) * 2 * Math.PI
          const sin = Math.sin(angle)
          const cos = Math.cos(angle)
          return (
            <line
              key={index}
              x1={121.5 + sin * 80}
              y1={121.5 - cos * 80}
              x2={121.5 + sin * 106}
              y2={121.5 - cos * 106}
              strokeWidth={15}
              strokeLinecap="round"
              className={index < filled ? "stroke-brand dark:stroke-primary" : "stroke-foreground/15"}
            />
          )
        })}
      </svg>
      <span className="absolute inset-0 flex items-center justify-center text-[45.5px] leading-none font-medium text-foreground tabular-nums">
        {percent}%
      </span>
    </div>
  )
}

/** A connected source: the Apple logo and its name, what it sends at the end. */
export function SourceRow({ name, sends }: { name: string; sends: string }) {
  return (
    <li className="flex h-7 w-full items-center justify-between">
      <span className="flex items-center gap-1.5 text-base leading-5 text-foreground">
        <img src={APPLE_LOGO} alt="" width={15} height={15} className="size-[15px] dark:invert" draggable={false} />
        {name}
      </span>
      <span className="text-[15px] leading-none text-subtle">{sends}</span>
    </li>
  )
}
