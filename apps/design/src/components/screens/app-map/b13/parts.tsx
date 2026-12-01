"use client"

import * as React from "react"
import { ArrowUpRight } from "lucide-react"

import {
  AppDock,
  BackButton,
  BodyFigure,
  BodyHero,
  DialDay,
  Greeting,
  PersonAvatar,
  PredictButton,
  VioletBackdrop,
} from "@workspace/ui/predict/app"
import { AppGlassBar, AppGlassCircle } from "@workspace/ui/predict/app/app-glass"
import { GridIcon, PredictMark, TodayIcon, TwinIcon } from "@workspace/ui/predict/app/icons"
import { GlassCard } from "@workspace/ui/components/liquid-glass/glass-card"
import { GlassLayer } from "@workspace/ui/components/liquid-glass/glass-layer"
import { cn } from "@workspace/ui/lib/utils"

import { Screen } from "../../screen"
import { APP_ASSETS } from "../../assets"

export { FlowPage, ReadingPage } from "../b08/parts"
export { GoodToKnow } from "../b03/parts"
export { TintField } from "../b04/parts"
export { SwitchRow } from "../b05/parts"

// Shared parts of app-map batch b13 (Figma "Phone app map · flows, actions,
// gaps"): the Today screen (week on the ring, greeting or back button, the body
// and its age chips, the dock with the menu or Ask open), the glass panels laid
// over it, the centred return states and the cards of the open menu.

/** The family photo on the Mehtas card. */
export const FAMILY_PHOTO = "/app/app-map/b13/avatar-family.png"

/* -------------------------------------------------------------------------- */
/* Today screen                                                                */
/* -------------------------------------------------------------------------- */

const WEEK = ["S", "M", "T", "W", "T", "F", "S"]
const TODAY_INDEX = 3

/** The week on the ring; today (Wednesday) is the small lavender disc at the top. */
function WeekDial() {
  return (
    <>
      {WEEK.map((label, index) => {
        const step = index - TODAY_INDEX
        const isToday = step === 0
        return (
          <DialDay
            key={index}
            step={step}
            label={label}
            aria-label={isToday ? "Today, Wednesday" : undefined}
            className={cn(isToday && "size-8 border-transparent bg-lavender text-[11px] opacity-100")}
          />
        )
      })}
    </>
  )
}

type DockOpen = "menu" | "ask"

/**
 * The Today dock. At rest it is the kit's AppDock with Today selected; with the
 * everything menu or Ask PREDICT open, that circle turns violet and Today goes lavender.
 */
export function TodayDock({ open }: { open?: DockOpen }) {
  if (!open) return <AppDock active="today" />
  const pressed = (children: React.ReactNode) => (
    <span
      data-glass-host=""
      className="relative flex size-12 items-center justify-center rounded-full bg-brand text-white shadow-[inset_0_4px_6px_rgb(255_255_255/0.4),inset_0_-1px_8px_rgb(255_255_255/0.2)]"
    >
      <GlassLayer material="tinted" />
      {children}
    </span>
  )
  return (
    <nav
      aria-label="Main"
      className="absolute bottom-5 left-1/2 z-40 flex h-[60px] w-[311px] -translate-x-1/2 items-center justify-between"
    >
      <AppGlassCircle aria-label="Everything" aria-expanded={open === "menu"} className="bg-white/90 dark:bg-white/10">
        {open === "menu" ? pressed(<GridIcon />) : <GridIcon />}
      </AppGlassCircle>

      <AppGlassBar className="flex h-[60px] w-[181px] items-center justify-center gap-[5px] bg-white/90 pr-3.5 pl-3 dark:bg-white/10">
        <button
          type="button"
          aria-label="Today"
          aria-current="page"
          className="flex h-12 items-center justify-center gap-1 rounded-full bg-lavender px-[18px] text-base leading-6 text-foreground outline-none focus-visible:ring-2 focus-visible:ring-brand/40"
        >
          <span>Today</span>
          <TodayIcon filled />
        </button>
        <button
          type="button"
          aria-label="Twin"
          className="flex h-10 items-center justify-center rounded-full px-4 text-foreground outline-none focus-visible:ring-2 focus-visible:ring-brand/40"
        >
          <TwinIcon />
        </button>
      </AppGlassBar>

      <AppGlassCircle aria-label="Ask PREDICT" aria-expanded={open === "ask"} className="bg-white/90 dark:bg-white/10">
        {open === "ask" ? (
          pressed(<PredictMark className="h-[20px] w-[18px]" />)
        ) : (
          <PredictMark className="h-[20px] w-[18px] text-foreground" />
        )}
      </AppGlassCircle>
    </nav>
  )
}

/**
 * The Today screen: the week on the ring, then either "Good Morning, Rohan" or
 * the back button with Rohan's photo, the body (optional), the violet glow (or
 * the bottom band) and the dock. Put the screen's cards in `children`.
 */
export function TodayScreen({
  header = "greeting",
  body = false,
  backdrop = "glow",
  dock,
  children,
}: {
  header?: "greeting" | "back"
  body?: boolean
  backdrop?: "glow" | "fade"
  dock?: DockOpen
  children?: React.ReactNode
}) {
  return (
    <Screen>
      <VioletBackdrop variant={backdrop} />
      <BodyHero dial={<WeekDial />} notch={false}>
        {body ? <BodyFigure src={APP_ASSETS.body} /> : null}
      </BodyHero>
      {header === "greeting" ? (
        <Greeting name="Rohan" avatarSrc={APP_ASSETS.avatarRohan} />
      ) : (
        <>
          <BackButton className="absolute top-[61px] left-[39px] z-20" />
          <PersonAvatar name="Rohan" src={APP_ASSETS.avatarRohan} size="lg" ring className="absolute top-[51px] left-[295px] z-20" />
        </>
      )}
      {children}
      <TodayDock open={dock} />
    </Screen>
  )
}

/* -------------------------------------------------------------------------- */
/* Over the body                                                               */
/* -------------------------------------------------------------------------- */

/** "Muscle Age 34": a frosted pill with white text over the body. */
function AgeChip({ label, value, className }: { label: string; value: string; className?: string }) {
  return (
    <button
      type="button"
      className={cn(
        "absolute z-10 flex h-8 items-center justify-between rounded-full bg-white/15 px-3 text-sm leading-5 text-white backdrop-blur-md outline-none ring-1 ring-white/25 focus-visible:ring-2 focus-visible:ring-white/60",
        className
      )}
    >
      <span>{label}</span>
      <span className="tabular-nums">{value}</span>
    </button>
  )
}

/** Both age chips at their rest positions. */
export function AgeChips() {
  return (
    <>
      <AgeChip label="Muscle Age" value="34" className="top-[458px] left-[244px] w-[135px]" />
      <AgeChip label="Twin Age" value="56" className="top-[539px] left-[26px] w-[134px]" />
    </>
  )
}

/** Last night against the usual band, drawn in white for the violet body. */
function TrendSpark() {
  return (
    <svg viewBox="0 0 176 77" className="h-[77px] w-[176px]" aria-hidden>
      <rect x={10} y={22} width={154} height={32} rx={8} className="fill-white/15" />
      <line x1={10} y1={38} x2={164} y2={38} strokeDasharray="3 4" className="stroke-white/40" />
      <polyline
        points="10,46 26,40 42,48 58,34 74,42 90,30 106,40 122,26 138,34 154,18 164,22"
        fill="none"
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
        className="stroke-white"
      />
      <circle cx={164} cy={22} r={3.5} className="fill-white" />
    </svg>
  )
}

/** "Health Trends / vs your 14-day typical", Sleep 7 h 40 last night, over the body. */
export function TrendsCard() {
  return (
    <section
      aria-label="Health Trends"
      className="absolute top-[605px] left-1/2 z-10 flex w-[275px] -translate-x-1/2 flex-col gap-3 p-4 text-white"
    >
      <header className="flex items-start justify-between">
        <div className="flex flex-col gap-1.5">
          <h2 className="text-sm leading-6">Health Trends</h2>
          <p className="text-[10px] leading-2">vs your 14-day typical</p>
        </div>
        <ArrowUpRight aria-hidden className="size-6" strokeWidth={1.5} />
      </header>
      <div className="flex items-end">
        <p className="flex w-[67px] shrink-0 flex-col">
          <span className="text-sm leading-5">Sleep</span>
          <span className="text-2xl leading-8 font-medium">7 h 40</span>
          <span className="text-xs leading-5">last night</span>
        </p>
        <TrendSpark />
      </div>
    </section>
  )
}

/* -------------------------------------------------------------------------- */
/* Panels and cards                                                            */
/* -------------------------------------------------------------------------- */

/** A panel of clear glass, lavender at 20% with the violet inner glow. */
export function GlassPanel({ className, ...props }: React.ComponentProps<typeof GlassCard>) {
  return (
    <GlassCard
      tint={0.55}
      className={cn("absolute z-20 flex flex-col rounded-[40px] bg-lavender/20 shadow-surface", className)}
      {...props}
    />
  )
}

/** The 21px title and its small line at the top of a panel. */
export function PanelHeading({
  title,
  text,
  action,
}: {
  title: React.ReactNode
  text: React.ReactNode
  action?: React.ReactNode
}) {
  return (
    <header className="flex w-full items-start justify-between">
      <div className="flex flex-col gap-3">
        <h2 className="text-[21px] leading-6 text-foreground">{title}</h2>
        <p className="text-xs leading-2 text-foreground">{text}</p>
      </div>
      {action}
    </header>
  )
}

/** The up-right arrow that opens a panel's full page. */
export function OpenArrow({ label }: { label: string }) {
  return (
    <button
      type="button"
      aria-label={label}
      className="flex size-6 items-center justify-center rounded-full text-foreground outline-none focus-visible:ring-2 focus-visible:ring-brand/40"
    >
      <ArrowUpRight className="size-6" strokeWidth={1.5} />
    </button>
  )
}

/** A white 40px-cornered card inside the menu panel. */
export function MenuCard({ className, ...props }: React.ComponentProps<"section">) {
  return (
    <section
      className={cn(
        "relative w-full shrink-0 overflow-hidden rounded-[40px] bg-background px-5 pt-5 text-foreground",
        className
      )}
      {...props}
    />
  )
}

/** Progress in four segments, the last part of a filled one lavender. */
function SegmentBar({ value }: { value: number }) {
  return (
    <div
      role="progressbar"
      aria-label="Family this week"
      aria-valuenow={value}
      aria-valuemin={0}
      aria-valuemax={100}
      className="flex h-[22px] w-full gap-[3px]"
    >
      {[0, 1, 2, 3].map((index) => {
        const fill = Math.min(1, Math.max(0, (value / 100) * 4 - index))
        return (
          <span key={index} className="relative flex-1 overflow-hidden rounded-[4px] bg-lavender first:rounded-s-full last:rounded-e-full dark:bg-white/10">
            <span className="absolute inset-y-0 start-0 bg-brand dark:bg-primary" style={{ width: `${fill * 100}%` }} />
          </span>
        )
      })}
    </div>
  )
}

/** "The Mehtas Family": who is in it, their photos and this week's 72%. */
export function FamilyCard() {
  return (
    <MenuCard className="h-[205px]">
      <h2 className="text-xl leading-6">The Mehtas Family</h2>
      <p className="mt-2 w-[162px] text-sm leading-[1.2]">5 people · you hold care access for two</p>
      <div className="absolute top-[23px] left-[203px] flex" aria-label="Rohan, Meera and 2 more">
        <PersonAvatar name="Rohan" src={APP_ASSETS.avatarRohan} size="lg" />
        <span className="-ms-5 size-[60px] overflow-hidden rounded-full bg-lavender">
          <img src={FAMILY_PHOTO} alt="" className="size-full object-cover object-[70%_10%]" draggable={false} />
        </span>
        <span className="-ms-[22px] flex size-[60px] items-center justify-center rounded-full bg-lavender text-xl text-foreground">
          +2
        </span>
      </div>
      <div className="absolute inset-x-[22px] top-[120px] flex flex-col gap-3">
        <div className="flex items-end justify-between">
          <span className="text-sm text-muted-foreground">+8 this week</span>
          <span className="flex items-start gap-1">
            <span className="text-2xl leading-7 tabular-nums">72</span>
            <span className="text-base text-muted-foreground">%</span>
          </span>
        </div>
        <SegmentBar value={72} />
      </div>
    </MenuCard>
  )
}

/** "All metrics": a line of the day with the Sleep Score chip at its peak. */
export function AllMetricsCard() {
  return (
    <MenuCard className="h-[170px]">
      <h2 className="text-xl leading-6">All metrics</h2>
      <p className="mt-2 w-[182px] text-sm leading-[1.2]">Everything your connected sources have written today.</p>
      <svg viewBox="0 0 347 106" className="absolute top-[51px] left-[7px] h-[106px] w-[347px]" aria-hidden>
        <line x1={12} y1={70} x2={326} y2={70} strokeDasharray="4 5" className="stroke-border" />
        <line x1={12} y1={94} x2={326} y2={94} strokeDasharray="4 5" className="stroke-border" />
        <path
          d="M12 74 C24 70 30 82 42 80 S62 66 74 72 S94 86 106 78 S128 62 140 70 S160 82 172 72 S192 58 204 64 S222 70 232 56 S246 52 252 50 C262 48 268 12 278 12 C288 12 292 56 304 58 S320 54 326 56"
          fill="none"
          strokeWidth={2}
          strokeLinecap="round"
          className="stroke-brand dark:stroke-primary"
        />
      </svg>
      <span className="absolute top-[103px] left-[216px] flex items-center gap-1.5 rounded-full bg-lavender/50 px-3 py-1.5 text-xs leading-5 text-foreground shadow-[inset_0_-1px_8px_rgb(0_0_0/0.1)] backdrop-blur-sm">
        <span aria-hidden className="size-1.5 rounded-full bg-brand dark:bg-primary" />
        Sleep Score
      </span>
    </MenuCard>
  )
}

/** "Upcoming appointment with Dr. Kavita Iyer", 6:15 pm: one notification line. */
export function AppointmentNote({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div className={cn("flex items-start gap-[3px] rounded-[24px] px-4 py-3 text-foreground", className)} {...props}>
      <p className="flex w-[187px] shrink-0 flex-col">
        <span className="text-sm font-medium">Upcoming appointment</span>
        <span className="text-xs">with Dr. Kavita Iyer at today...</span>
      </p>
      <span className="flex-1 text-end text-[11px]">6:15 pm</span>
    </div>
  )
}

/** The centred state over the ring: a 120px lavender icon, 28px title, a line, two actions. */
export function TodayState({
  icon,
  title,
  text,
  primary,
  secondary,
  width = 290,
}: {
  icon: React.ReactNode
  title: string
  text: string
  primary: string
  secondary: string
  width?: number
}) {
  return (
    <div className="absolute top-[283px] left-0 z-10 flex w-[402px] flex-col items-center gap-4 px-2.5">
      <div className="flex w-full flex-col items-center gap-3.5 text-center">
        <span aria-hidden className="flex size-[120px] items-center justify-center rounded-full bg-lavender text-brand dark:bg-white/10 dark:text-primary">
          {icon}
        </span>
        <h1 className="text-[28px] leading-[34px] font-medium text-foreground">{title}</h1>
        <p className="text-base leading-[22px] text-subtle">{text}</p>
      </div>
      <PredictButton style={{ width }}>{primary}</PredictButton>
      <PredictButton variant="accent" className="text-sm leading-5" style={{ width }}>
        {secondary}
      </PredictButton>
    </div>
  )
}

/** The streak ring: a lavender track, the violet arc for the days kept, the count inside. */
export function StreakRing({
  days,
  of,
  className,
}: {
  days: number
  of: number
  className?: string
}) {
  const radius = 77.5
  const length = 2 * Math.PI * radius
  return (
    <div
      role="img"
      aria-label={`${days} of ${of} days`}
      className={cn("relative size-[179px] shrink-0", className)}
    >
      <svg aria-hidden viewBox="0 0 179 179" className="size-full -rotate-90">
        <circle cx={89.5} cy={89.5} r={radius} fill="none" strokeWidth={24} className="stroke-lavender dark:stroke-white/10" />
        <circle
          cx={89.5}
          cy={89.5}
          r={radius}
          fill="none"
          strokeWidth={24}
          strokeLinecap="round"
          strokeDasharray={`${(length * days) / of} ${length}`}
          className="stroke-brand dark:stroke-primary"
        />
      </svg>
      <span className="absolute top-[34px] left-0 w-full text-center text-2xl leading-none font-medium text-foreground tabular-nums">
        {days}
      </span>
      <span className="absolute top-[110px] left-0 w-full text-center text-[10.4px] leading-none text-subtle">days</span>
    </div>
  )
}
