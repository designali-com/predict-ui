"use client"

import * as React from "react"
import { ArrowUpRight } from "lucide-react"

import { cn } from "@workspace/ui/lib/utils"
import { AppDock } from "@workspace/ui/predict/app/app-dock"
import { BodyFigure, BodyHero, DialMarker, Greeting } from "@workspace/ui/predict/app/body-hero"
import { AppChip } from "@workspace/ui/predict/app/indicators"
import { IconTile } from "@workspace/ui/predict/app/person-avatar"
import { PredictButton } from "@workspace/ui/predict/app/predict-button"
import { GlassSurfaceCard, SurfaceCard } from "@workspace/ui/predict/app/surface-card"

import { APP_ASSETS } from "../../assets"
import { Screen } from "../../screen"

// Shared parts of the "Proposed Today" card and state frames: the Today page
// (greeting, week on the ring, body, age chips, daily brief, dock) with a card
// laid over the top of the ring.

/* -------------------------------------------------------------------------- */
/* The week on the ring                                                        */
/* -------------------------------------------------------------------------- */

/** Days around Wednesday, at the angles the Figma frames place them. */
const RING_DAYS: { label: string; angle: number }[] = [
  { label: "S", angle: -54.58 },
  { label: "M", angle: -33.35 },
  { label: "T", angle: -15 },
  { label: "T", angle: 15 },
  { label: "F", angle: 30 },
  { label: "S", angle: 60 },
]

/** Today's week on the ring. `today="halo"` is the large violet W, `soft` the small lavender one. */
function TodayWeek({ today = "halo" }: { today?: "halo" | "soft" }) {
  return (
    <>
      {RING_DAYS.map((day, i) => (
        <DialMarker key={i} step={day.angle / 16}>
          <span className="flex size-8 items-center justify-center rounded-full border border-black/10 bg-background text-[10.5px] leading-none text-foreground dark:border-white/15">
            {day.label}
          </span>
        </DialMarker>
      ))}
      <DialMarker step={0} tilt={false} className={today === "halo" ? "-mt-1.5" : undefined}>
        {today === "halo" ? (
          <span
            aria-current="date"
            className="flex size-[60px] items-center justify-center rounded-full bg-lavender"
          >
            <span className="flex size-12 items-center justify-center rounded-full bg-brand text-2xl leading-none text-white shadow-[inset_0_4px_6px_rgb(255_255_255/0.4),inset_0_-1px_8px_rgb(255_255_255/0.2)]">
              W
            </span>
          </span>
        ) : (
          <span
            aria-current="date"
            className="flex size-8 items-center justify-center rounded-full bg-lavender text-[10.5px] leading-none text-[#030303]"
          >
            W
          </span>
        )}
      </DialMarker>
    </>
  )
}

/* -------------------------------------------------------------------------- */
/* Age chips and the daily brief                                               */
/* -------------------------------------------------------------------------- */

/** "Muscle Age, est. 34": a lavender label laid over the body. */
function AgeChip({
  label,
  value,
  className,
  style,
}: {
  label: string
  value: React.ReactNode
  className?: string
  style?: React.CSSProperties
}) {
  return (
    <AppChip
      className={cn(
        "absolute justify-between gap-0 px-3 text-sm leading-5 font-normal text-foreground dark:text-foreground",
        className
      )}
      style={style}
    >
      <span>{label}</span>
      <span>{value}</span>
    </AppChip>
  )
}

/** The dark "Daily brief" card over the body. `extra` shows the next step and last night. */
function DailyBrief({
  extra = true,
  className,
  style,
}: {
  extra?: boolean
  className?: string
  style?: React.CSSProperties
}) {
  return (
    <SurfaceCard
      tone="dark"
      radius="md"
      padding="none"
      className={cn("absolute left-[48px] w-[307px] items-center gap-3 p-[30px]", className)}
      style={style}
    >
      <div className="flex w-full items-center justify-between">
        <p className="text-base leading-[1.25]">Daily brief</p>
        <ArrowUpRight aria-hidden className="size-6" strokeWidth={1.25} />
      </div>
      <p className="w-full text-[22px] leading-[1.25] font-medium">Magnesium trial, day 12 of 28</p>
      <p className="w-full text-sm leading-[1.25]">You started it. Sleep is its main result.</p>
      <PredictButton variant="accent" size="md" className="w-[247px]">
        Mark taken
      </PredictButton>
      {extra ? (
        <>
          <p className="w-full text-[13px] leading-[1.25]">Next step: Ask Dr. Mehta about LDL, Thu 3 Dec</p>
          <p className="w-full text-[13px] leading-[1.25]">Last night: 7 h 40 m, 40 min under your usual.</p>
        </>
      ) : null}
    </SurfaceCard>
  )
}

/* -------------------------------------------------------------------------- */
/* The Today page                                                              */
/* -------------------------------------------------------------------------- */

type TodayPageProps = {
  /** Where the body render starts. */
  bodyTop?: number
  today?: "halo" | "soft"
  /** Age chip positions; `null` hides them. */
  chips?: { muscle: [number, number]; twin: [number, number] } | null
  /** Top of the daily brief; `null` hides it. Under a card it peeks out above the dock. */
  briefTop?: number | null
  briefExtra?: boolean
  /** `fade` is the violet fade under the dock; `glow` the large violet glow of the first day. */
  bottom?: "fade" | "glow"
  /** Cards laid over the page. */
  children?: React.ReactNode
}

const PEEK_CHIPS = { muscle: [232, 560], twin: [26, 620] } as { muscle: [number, number]; twin: [number, number] }

function TodayPage({
  bodyTop = 458,
  today = "halo",
  chips = PEEK_CHIPS,
  briefTop = 702,
  briefExtra = true,
  bottom = "fade",
  children,
}: TodayPageProps) {
  return (
    <Screen>
      <BodyFigure src={APP_ASSETS.body} style={{ top: bodyTop }} />
      {bottom === "glow" ? (
        <div
          aria-hidden
          className="pointer-events-none absolute -bottom-[438px] -left-[95px] size-[593px] rounded-full bg-brand blur-[100px]"
        />
      ) : null}
      <BodyHero notch={false} dial={<TodayWeek today={today} />} />
      <Greeting name="Rohan" avatarSrc={APP_ASSETS.avatarRohan} />
      {chips ? (
        <>
          <AgeChip
            label="Muscle Age, est."
            value="34"
            className="w-[158px]"
            style={{ left: chips.muscle[0], top: chips.muscle[1] }}
          />
          <AgeChip
            label="Twin Age, est."
            value="42"
            className="w-[146px]"
            style={{ left: chips.twin[0], top: chips.twin[1] }}
          />
        </>
      ) : null}
      {briefTop !== null ? <DailyBrief extra={briefExtra} style={{ top: briefTop }} /> : null}
      {bottom === "fade" ? (
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 bottom-0 z-30 h-[100px] bg-gradient-to-t from-brand to-transparent blur-[0.5px]"
        />
      ) : null}
      {children}
      <AppDock active="today" />
    </Screen>
  )
}

/* -------------------------------------------------------------------------- */
/* Cards over the ring                                                         */
/* -------------------------------------------------------------------------- */

/** The 346px glass card at the top of the ring. */
function TopCard({ className, ...props }: React.ComponentProps<typeof GlassSurfaceCard>) {
  return (
    <GlassSurfaceCard
      className={cn("absolute top-[242px] left-1/2 z-30 w-[346px] -translate-x-1/2 gap-4 rounded-[32px] p-6", className)}
      {...props}
    />
  )
}

/** Icon tile and title, the first line of a state card. */
function TopCardHeader({ icon, children }: { icon: React.ReactNode; children: React.ReactNode }) {
  return (
    <div className="flex w-full items-center gap-2.5">
      <IconTile className="[&_svg:not([class*='size-'])]:size-[22px]">{icon}</IconTile>
      <h2 className="min-w-0 flex-1 text-lg leading-[1.25] font-medium">{children}</h2>
    </div>
  )
}

/** "Streak" … "Close": a sheet-like card's title row. */
function TopCardTitleRow({ children, action = "Close" }: { children: React.ReactNode; action?: string }) {
  return (
    <div className="flex w-full items-center justify-between leading-[1.25] whitespace-nowrap">
      <h2 className="text-[21px] font-normal">{children}</h2>
      <button
        type="button"
        className="rounded-full text-[15px] text-brand outline-none focus-visible:ring-2 focus-visible:ring-brand/40 dark:text-primary"
      >
        {action}
      </button>
    </div>
  )
}

function TopCardText({ className, ...props }: React.ComponentProps<"p">) {
  return <p className={cn("w-full text-sm leading-[1.25] text-subtle", className)} {...props} />
}

/** A row of actions inside a card. */
function TopCardActions({ className, ...props }: React.ComponentProps<"div">) {
  return <div className={cn("flex w-full items-center gap-2 pt-1", className)} {...props} />
}

/** A lavender fact inside a card ("Longest run 12 days"). */
function FactRow({ title, children }: { title: React.ReactNode; children: React.ReactNode }) {
  return (
    <div className="flex w-full flex-col gap-1 rounded-[19px] bg-lavender px-[18px] py-3.5 dark:bg-white/10">
      <p className="text-[17px] leading-none font-medium">{title}</p>
      <p className="text-sm leading-5 text-subtle">{children}</p>
    </div>
  )
}

export {
  AgeChip,
  DailyBrief,
  FactRow,
  TodayPage,
  TodayWeek,
  TopCard,
  TopCardActions,
  TopCardHeader,
  TopCardText,
  TopCardTitleRow,
  type TodayPageProps,
}
