"use client"

import * as React from "react"
import { ChevronRight } from "lucide-react"

import {
  AppDock,
  BodyFigure,
  BodyHero,
  DialMarker,
  GlassSurfaceCard,
  Greeting,
  SurfaceCard,
  VioletBackdrop,
} from "@workspace/ui/predict/app"
import { cn } from "@workspace/ui/lib/utils"

import { APP_ASSETS } from "../../assets"
import { Screen } from "../../screen"
import { CardHead, TwinCard } from "../b01/parts"
import { ScoreRing, StatusChip } from "../b05/parts"

export { CardHead, TwinCard }

// Shared parts of app map batch 12: the Today page with Wednesday on the ring
// (small lavender disc, or the violet disc in its halo while picking a day),
// the 381px glass card laid over the ring, its marker rows, the big reading,
// the gauge card ("Your score", "Your streak"), the day cards of the picker,
// the sleep-stage rows and a dimmed wrapper for the frames Figma shows at 40%.

/* -------------------------------------------------------------------------- */
/* The week on the ring                                                        */
/* -------------------------------------------------------------------------- */

/** Ring angles of the six days around Wednesday, as the frames place them. */
const RING_DAYS = [
  { angle: -54.58, label: "S" },
  { angle: -33.35, label: "M" },
  { angle: -15, label: "T" },
  { angle: 15, label: "T" },
  { angle: 30, label: "F" },
  { angle: 60, label: "S" },
]

/** The week on the ring. `picking` shows Wednesday as the 48px violet disc in a lavender halo. */
export function WeekRing({ picking = false }: { picking?: boolean }) {
  return (
    <>
      {RING_DAYS.map((day, i) => (
        <DialMarker key={i} step={day.angle / 16}>
          <button
            type="button"
            className="flex size-8 items-center justify-center rounded-full border border-[#e2e2e2] bg-background text-[10.5px] leading-none text-foreground outline-none focus-visible:ring-2 focus-visible:ring-brand/40 dark:border-white/15"
          >
            {day.label}
          </button>
        </DialMarker>
      ))}
      <DialMarker step={0} tilt={false} className={picking ? "-mt-1.5" : undefined}>
        {picking ? (
          <span aria-current="date" aria-label="Wednesday" className="flex size-[60px] items-center justify-center rounded-full bg-lavender">
            <span className="flex size-12 items-center justify-center rounded-full bg-brand text-2xl leading-none text-white shadow-[inset_0_4px_6px_rgb(255_255_255/0.4),inset_0_-1px_8px_rgb(255_255_255/0.2)]">
              W
            </span>
          </span>
        ) : (
          <button
            type="button"
            aria-current="date"
            aria-label="Today, Wednesday"
            className="flex size-8 items-center justify-center rounded-full bg-lavender text-[10.5px] leading-none text-foreground outline-none focus-visible:ring-2 focus-visible:ring-brand/40"
          >
            W
          </button>
        )}
      </DialMarker>
    </>
  )
}

/* -------------------------------------------------------------------------- */
/* The Today page                                                              */
/* -------------------------------------------------------------------------- */

/**
 * Today: the violet glow, the body render low behind the cards (`body`), the
 * ring with the week, "Good Morning, Rohan" and the dock with Today selected.
 */
export function TodayPage({
  body = true,
  picking = false,
  children,
}: {
  body?: boolean
  picking?: boolean
  children: React.ReactNode
}) {
  return (
    <Screen>
      <VioletBackdrop />
      {body ? <BodyFigure src={APP_ASSETS.body} style={{ top: 605 }} /> : null}
      <BodyHero notch={false} dial={<WeekRing picking={picking} />} />
      <Greeting name="Rohan" avatarSrc={APP_ASSETS.avatarRohan} />
      {children}
      <AppDock active="today" className="z-40" />
    </Screen>
  )
}

/** The 381px glass card over the ring, centred, its top at `top`. */
export function TodayCard({
  top,
  className,
  children,
}: {
  top: number
  className?: string
  children: React.ReactNode
}) {
  return (
    <div className="absolute left-1/2 z-30 -translate-x-1/2" style={{ top }}>
      <TwinCard className={className}>{children}</TwinCard>
    </div>
  )
}

/** A row in a Today card: 21px name, a 12px line, a chevron over the reading. */
export function ReadingRow({
  name,
  detail,
  reading,
}: {
  name: string
  detail: string
  reading: React.ReactNode
}) {
  return (
    <button
      type="button"
      className="-mx-2 flex w-[calc(100%+16px)] items-start justify-between gap-3 rounded-[16px] px-2 py-1 text-start outline-none hover:bg-lavender/40 focus-visible:ring-2 focus-visible:ring-brand/40"
    >
      <span className="flex min-w-0 flex-col gap-2">
        <span className="text-[21px] leading-6 text-foreground">{name}</span>
        <span className="text-xs leading-[1.25] text-foreground">{detail}</span>
      </span>
      <span className="flex h-[42px] shrink-0 flex-col items-end justify-between">
        <ChevronRight className="size-6 text-foreground" strokeWidth={1.5} aria-hidden />
        <span className="text-xs leading-none whitespace-nowrap text-foreground tabular-nums">{reading}</span>
      </span>
    </button>
  )
}

/** "18 ng/mL": the number, the unit in italics. */
export function Unit({ value, unit }: { value: string; unit: string }) {
  return (
    <>
      {value} <em>{unit}</em>
    </>
  )
}

/** The 96px reading with a 14px note at its foot ("40", "9 years older"). */
export function BigReading({ value, note }: { value: string; note: string }) {
  return (
    <p className="flex items-end gap-3 text-foreground">
      <span className="text-[96px] leading-[0.91] tabular-nums">{value}</span>
      <span className="pb-1 text-sm leading-none">{note}</span>
    </p>
  )
}

/* -------------------------------------------------------------------------- */
/* Gauge card                                                                  */
/* -------------------------------------------------------------------------- */

/** "Your score" / "Your streak": centred title and line, the 240px ring, a lavender tag. */
export function GaugeCard({
  title,
  lead,
  value,
  label,
  tag,
}: {
  title: string
  lead: string
  value: number
  label: string
  tag: string
}) {
  return (
    <TodayCard top={207} className="h-[461px] items-center justify-between">
      <div className="flex flex-col items-center gap-2.5 text-center whitespace-nowrap">
        <h2 className="text-[30px] leading-9 font-medium text-foreground">{title}</h2>
        <p className="text-base leading-5 text-foreground">{lead}</p>
      </div>
      <ScoreRing score={value} label={label} />
      <span className="flex h-[23px] items-center justify-center rounded-full bg-lavender px-3 text-xs text-foreground">
        {tag}
      </span>
    </TodayCard>
  )
}

/* -------------------------------------------------------------------------- */
/* Day cards of the picker                                                     */
/* -------------------------------------------------------------------------- */

/** The day score: a dashed lavender ring and a solid one, each violet across the top, 25 / 100 inside. */
function DayScore({ value }: { value: number }) {
  const outerR = 74
  const innerR = 53.5
  const half = (r: number) => `M ${79 - r} 79 A ${r} ${r} 0 0 1 ${79 + r} 79`
  return (
    <div className="relative size-[158px] shrink-0" role="img" aria-label={`Day score ${value} of 100`}>
      <svg viewBox="0 0 158 158" className="absolute inset-0 size-full" aria-hidden>
        <circle cx="79" cy="79" r={outerR} fill="none" strokeWidth="10" strokeDasharray="14 9" className="stroke-lavender" />
        <path d={half(outerR)} fill="none" strokeWidth="10" strokeDasharray="14 9" strokeLinecap="round" className="stroke-brand dark:stroke-primary" />
        <circle cx="79" cy="79" r={innerR} fill="none" strokeWidth="15" className="stroke-lavender" />
        <path d={half(innerR)} fill="none" strokeWidth="15" strokeLinecap="round" className="stroke-brand dark:stroke-primary" />
        <circle cx="79" cy="79" r="40" className="fill-lavender" />
      </svg>
      <span className="absolute inset-x-0 top-[58px] text-center text-[36px] leading-5 text-brand tabular-nums dark:text-primary">
        {value}
      </span>
      <span className="absolute inset-x-0 top-[84px] text-center text-xs leading-5 text-brand dark:text-primary">/100</span>
    </div>
  )
}

const DAY_STATS = [
  { label: "Walk", value: "40 Min" },
  { label: "Snack", value: "Roasted Chana" },
  { label: "Walk", value: "40 Min" },
]

/** A day on the picker: its date, the day score and what was logged. */
export function DayCard({ className, style }: { className?: string; style?: React.CSSProperties }) {
  return (
    <GlassSurfaceCard
      className={cn("absolute z-20 w-[264px] items-center justify-between rounded-[32px] p-6 shadow-[inset_0_0_30px_rgb(66_0_128/0.2)]", className)}
      style={style}
    >
      <p className="text-sm leading-5 whitespace-nowrap text-foreground">Wednesday, 27 December, 2026</p>
      <DayScore value={25} />
      <dl className="flex items-start gap-6 text-foreground">
        {DAY_STATS.map((stat, i) => (
          <div key={i} className="flex flex-col">
            <dt className="text-xs leading-5">{stat.label}</dt>
            <dd className="w-[60px] text-sm leading-4 font-medium">{stat.value}</dd>
          </div>
        ))}
      </dl>
    </GlassSurfaceCard>
  )
}

/* -------------------------------------------------------------------------- */
/* White pages                                                                 */
/* -------------------------------------------------------------------------- */

/** The frames Figma shows at 40% (not in this release). */
export function Dimmed({ children }: { children: React.ReactNode }) {
  return <div className="opacity-40">{children}</div>
}

/** A row of the sleep stages: name, time and its status chip. */
export function StageRow({ name, time, status }: { name: string; time: string; status: string }) {
  return (
    <div className="flex w-full items-center gap-2.5 px-3 py-3.5">
      <span className="flex-1 text-base leading-none font-medium text-foreground">{name}</span>
      <span className="text-[15px] leading-none whitespace-nowrap text-subtle">{time}</span>
      <StatusChip>{status}</StatusChip>
    </div>
  )
}

/** The lavender card of rows with hairlines between them. */
export function RowsCard({ children }: { children: React.ReactNode }) {
  const rows = React.Children.toArray(children)
  return (
    <SurfaceCard tone="lavender" radius="lg" padding="none" className="w-full p-2">
      {rows.map((row, index) => (
        <React.Fragment key={index}>
          {index > 0 ? <span aria-hidden className="h-px w-full bg-[#dadada] dark:bg-white/10" /> : null}
          {row}
        </React.Fragment>
      ))}
    </SurfaceCard>
  )
}
