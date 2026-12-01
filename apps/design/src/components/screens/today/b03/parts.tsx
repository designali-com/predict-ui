"use client"

import * as React from "react"
import { ArrowUpRight } from "lucide-react"

import { cn } from "@workspace/ui/lib/utils"
import { AppDock } from "@workspace/ui/predict/app/app-dock"
import { BodyFigure, BodyHero, DialMarker, Greeting } from "@workspace/ui/predict/app/body-hero"
import { IconTile } from "@workspace/ui/predict/app/person-avatar"
import { SurfaceCard } from "@workspace/ui/predict/app/surface-card"

import { APP_ASSETS } from "../../assets"
import { Screen } from "../../screen"
import { AgeChip, DailyBrief } from "../b02/parts"

// Shared parts of the "Proposed Today" states in this batch: the Today page
// (greeting, week on the ring, body, age chips, brief or state card over the
// body, dock), with an optional glass card laid over the top of the ring.

/* -------------------------------------------------------------------------- */
/* The week on the ring                                                        */
/* -------------------------------------------------------------------------- */

/** Ring angles of the six days around today, left to right. */
const RING_ANGLES = [-54.58, -33.35, -15, 15, 30, 60]

/** Days around Wednesday. */
const WEEK_AROUND_WED = ["S", "M", "T", "T", "F", "S"]

function TodayWeek({
  today = "halo",
  todayLabel = "W",
  days = WEEK_AROUND_WED,
}: {
  /** `halo` is the large violet disc, `soft` the small lavender one. */
  today?: "halo" | "soft"
  todayLabel?: string
  /** Six letters around today, left to right. */
  days?: string[]
}) {
  return (
    <>
      {RING_ANGLES.map((angle, i) => (
        <DialMarker key={i} step={angle / 16}>
          <span className="flex size-8 items-center justify-center rounded-full border border-black/10 bg-background text-[10.5px] leading-none text-foreground dark:border-white/15">
            {days[i]}
          </span>
        </DialMarker>
      ))}
      <DialMarker step={0} tilt={false} className={today === "halo" ? "-mt-1.5" : undefined}>
        {today === "halo" ? (
          <span aria-current="date" className="flex size-[60px] items-center justify-center rounded-full bg-lavender">
            <span className="flex size-12 items-center justify-center rounded-full bg-brand text-2xl leading-none text-white shadow-[inset_0_4px_6px_rgb(255_255_255/0.4),inset_0_-1px_8px_rgb(255_255_255/0.2)]">
              {todayLabel}
            </span>
          </span>
        ) : (
          <span
            aria-current="date"
            className="flex size-8 items-center justify-center rounded-full bg-lavender text-[10.5px] leading-none text-[#030303]"
          >
            {todayLabel}
          </span>
        )}
      </DialMarker>
    </>
  )
}

/* -------------------------------------------------------------------------- */
/* The Today page                                                              */
/* -------------------------------------------------------------------------- */

type Chips = { muscle: [number, number]; twin: [number, number] }

type TodayPageProps = {
  /** Where the body render starts. */
  bodyTop?: number
  today?: "halo" | "soft"
  todayLabel?: string
  days?: string[]
  /** Age chip positions; `null` hides them. */
  chips?: Chips | null
  /** Top of the default daily brief; `null` hides it. */
  briefTop?: number | null
  /** A card over the body in place of the daily brief. */
  bodyCard?: React.ReactNode
  /** `fade` under the dock, the large violet `glow`, or both. */
  bottom?: "fade" | "glow" | "both"
  /** Cards laid over the top of the ring. */
  children?: React.ReactNode
}

function TodayPage({
  bodyTop = 240,
  today = "halo",
  todayLabel,
  days,
  chips = null,
  briefTop = null,
  bodyCard,
  bottom = "glow",
  children,
}: TodayPageProps) {
  const glow = bottom === "glow" || bottom === "both"
  const fade = bottom === "fade" || bottom === "both"
  return (
    <Screen>
      <BodyFigure src={APP_ASSETS.body} style={{ top: bodyTop }} />
      {glow ? (
        <div
          aria-hidden
          className="pointer-events-none absolute -bottom-[438px] -left-[95px] size-[593px] rounded-full bg-brand blur-[100px]"
        />
      ) : null}
      <BodyHero notch={false} dial={<TodayWeek today={today} todayLabel={todayLabel} days={days} />} />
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
      {briefTop !== null ? <DailyBrief style={{ top: briefTop }} /> : null}
      {bodyCard}
      {fade ? (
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
/* Cards over the body                                                         */
/* -------------------------------------------------------------------------- */

/** The 307px violet card over the body, white text (in place of the daily brief). */
function BodyCard({ className, ...props }: React.ComponentProps<typeof SurfaceCard>) {
  return (
    <SurfaceCard
      tone="dark"
      radius="md"
      padding="none"
      className={cn("absolute left-[48px] z-10 w-[307px] gap-3 p-[30px]", className)}
      {...props}
    />
  )
}

function BodyCardTitle({ className, ...props }: React.ComponentProps<"h2">) {
  return <h2 className={cn("w-full text-lg leading-[1.25] font-medium", className)} {...props} />
}

function BodyCardText({ className, ...props }: React.ComponentProps<"p">) {
  return <p className={cn("w-full text-sm leading-[1.25] opacity-90", className)} {...props} />
}

/** "Daily brief ↗": the brief's header row. */
function BriefHeader() {
  return (
    <div className="flex w-full items-center justify-between">
      <p className="text-base leading-[1.25]">Daily brief</p>
      <button
        type="button"
        aria-label="Open daily brief"
        className="-m-2 flex size-10 items-center justify-center rounded-full outline-none focus-visible:ring-2 focus-visible:ring-white/60"
      >
        <ArrowUpRight aria-hidden className="size-6" strokeWidth={1.25} />
      </button>
    </div>
  )
}

/* -------------------------------------------------------------------------- */
/* Rows inside the top card                                                    */
/* -------------------------------------------------------------------------- */

/** A lavender row: optional leading tile, title, line and an optional trailing part. */
function TintRow({
  lead,
  title,
  children,
  trail,
  className,
}: {
  lead?: React.ReactNode
  title: React.ReactNode
  children?: React.ReactNode
  trail?: React.ReactNode
  className?: string
}) {
  return (
    <div
      className={cn(
        "flex w-full items-center gap-3 rounded-[18px] bg-lavender px-3.5 py-[11px] dark:bg-white/10",
        className
      )}
    >
      {lead}
      <div className="flex min-w-0 flex-1 flex-col gap-0.5 leading-[1.25]">
        <p className="text-base font-medium">{title}</p>
        {children ? <p className="text-[13px] text-subtle">{children}</p> : null}
      </div>
      {trail}
    </div>
  )
}

/** A round tile with a letter in it ("M" for Dr. Mehta). */
function LetterTile({ children }: { children: React.ReactNode }) {
  return <IconTile className="rounded-full text-lg">{children}</IconTile>
}

/** Vertical bars, half violet, the strong ones full violet. */
function StepBars({ bars, label }: { bars: number[]; label: string }) {
  return (
    <div role="img" aria-label={label} className="flex w-[292px] items-end justify-between px-0.5">
      {bars.map((h, i) => (
        <span
          key={i}
          className={cn(
            "w-3 rounded-t-[4px]",
            i === 6 || i === bars.length - 1 ? "bg-brand dark:bg-primary" : "bg-brand/50 dark:bg-primary/50"
          )}
          style={{ height: h }}
        />
      ))}
    </div>
  )
}

export {
  BodyCard,
  BodyCardText,
  BodyCardTitle,
  BriefHeader,
  LetterTile,
  StepBars,
  TintRow,
  TodayPage,
  TodayWeek,
  type Chips,
  type TodayPageProps,
}
