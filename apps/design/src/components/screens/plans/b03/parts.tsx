"use client"

import * as React from "react"

import { cn } from "@workspace/ui/lib/utils"
import { GlassCard } from "@workspace/ui/components/liquid-glass/glass-card"
import { AppDock } from "@workspace/ui/predict/app/app-dock"
import { VioletBackdrop } from "@workspace/ui/predict/app/app-page"
import { ProfileTopBar } from "@workspace/ui/predict/app/care"
import { AppChip } from "@workspace/ui/predict/app/indicators"
import { PlanHeader, PlanTile, PlanTileText, PlanTileTitle } from "@workspace/ui/predict/app/plans"
import { PredictButton } from "@workspace/ui/predict/app/predict-button"
import { GlassSurfaceCard } from "@workspace/ui/predict/app/surface-card"

import { APP_ASSETS } from "../../assets"
import { Screen } from "../../screen"

// Shared parts of the "Proposed Plans" help and trial screens in this batch:
// the family-home page (back button, Rohan's photo, the dock on its violet
// band), the 346px glass card everything sits on, the lavender note tiles,
// the trial ring, a result row with its status chip, the glass sheet that
// rises from the bottom edge and the dark toast with Undo.

/* -------------------------------------------------------------------------- */
/* Page                                                                        */
/* -------------------------------------------------------------------------- */

/** Back button, Rohan's photo, the dock and its violet band. */
function HomePage({ children }: { children: React.ReactNode }) {
  return (
    <Screen>
      <VioletBackdrop variant="fade" />
      <ProfileTopBar name="Rohan" avatarSrc={APP_ASSETS.avatarRohan} />
      {children}
      <AppDock active="today" />
    </Screen>
  )
}

/** The 346px glass card at y = 147 the page's content sits on. */
function HomeCard({
  className,
  children,
  "aria-label": ariaLabel,
}: {
  className?: string
  children: React.ReactNode
  "aria-label"?: string
}) {
  return (
    <GlassSurfaceCard
      role="region"
      aria-label={ariaLabel}
      className={cn("absolute top-[147px] left-1/2 z-10 w-[346px] -translate-x-1/2 gap-3 rounded-[32px] p-6", className)}
    >
      {children}
    </GlassSurfaceCard>
  )
}

/** "I feel unwell / Record it, then reach a person" at the top of a card. */
function CardTitle({ title, description }: { title: React.ReactNode; description: React.ReactNode }) {
  return <PlanHeader title={title} description={description} className="h-[42px]" />
}

/* -------------------------------------------------------------------------- */
/* Notes and actions                                                           */
/* -------------------------------------------------------------------------- */

type Note = { title: React.ReactNode; text: React.ReactNode }

/** Lavender tiles, 10px apart: a 17px title and a grey line each. */
function NoteTiles({ notes }: { notes: Note[] }) {
  return (
    <div role="list" className="flex w-full flex-col gap-2.5">
      {notes.map((note, i) => (
        <PlanTile key={i} role="listitem" padding="lg" className="gap-1">
          <PlanTileTitle>{note.title}</PlanTileTitle>
          <PlanTileText>{note.text}</PlanTileText>
        </PlanTile>
      ))}
    </div>
  )
}

/** The violet main action and the lavender quiet ones under it. */
function CardActions({
  primary,
  secondary = [],
  width,
}: {
  primary: React.ReactNode
  secondary?: React.ReactNode[]
  /** Width of the buttons in px; the card's full width by default. */
  width?: number
}) {
  const style = width ? { width } : undefined
  return (
    <div className="flex w-full flex-col items-center gap-3">
      <PredictButton block={!width} style={style}>
        {primary}
      </PredictButton>
      {secondary.map((label, i) => (
        <PredictButton key={i} variant="accent" block={!width} style={style}>
          {label}
        </PredictButton>
      ))}
    </div>
  )
}

/** A help or trial card: its title, the note tiles and the actions. */
function NotesCard({
  title,
  description,
  notes,
  primary,
  secondary,
  width,
}: {
  title: string
  description: React.ReactNode
  notes: Note[]
  primary: React.ReactNode
  secondary?: React.ReactNode[]
  width?: number
}) {
  return (
    <HomeCard aria-label={title}>
      <CardTitle title={title} description={description} />
      <NoteTiles notes={notes} />
      <CardActions primary={primary} secondary={secondary} width={width} />
    </HomeCard>
  )
}

/* -------------------------------------------------------------------------- */
/* Trial ring                                                                  */
/* -------------------------------------------------------------------------- */

/** The 240px ring of a trial: lavender track, violet arc for the days done, the count inside. */
function TrialRing({ day, of }: { day: number; of: number }) {
  const size = 240
  const stroke = 24
  const r = (size - stroke) / 2
  const c = 2 * Math.PI * r
  const done = Math.min(1, day / of)
  return (
    <div
      role="img"
      aria-label={`Day ${day} of ${of}`}
      className="relative size-[240px] shrink-0"
    >
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} className="absolute inset-0 -rotate-90" aria-hidden="true">
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" strokeWidth={stroke} className="stroke-lavender" />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={`${c * done} ${c}`}
          className="stroke-brand dark:stroke-primary"
        />
      </svg>
      <div aria-hidden="true" className="absolute inset-0 flex flex-col items-center justify-center gap-1.5">
        <span className="text-[58px] leading-none font-medium tabular-nums text-foreground">{day}</span>
        <span className="text-sm leading-none text-subtle">of {of} days</span>
      </div>
    </div>
  )
}

/** The trial card: title, one line, the ring, a status chip and two actions. */
function TrialCard({
  title,
  description,
  day,
  of,
  status,
  primary,
  secondary,
  width,
}: {
  title: string
  description: React.ReactNode
  day: number
  of: number
  status: React.ReactNode
  primary: React.ReactNode
  secondary: React.ReactNode
  width: number
}) {
  return (
    <HomeCard aria-label={title} className="items-center">
      <div className="flex h-[396px] flex-col items-center justify-between">
        <header className="flex flex-col items-center gap-2.5 text-center whitespace-nowrap">
          <h1 className="text-[30px] leading-9 font-medium text-foreground">{title}</h1>
          <p className="text-base leading-5 text-foreground">{description}</p>
        </header>
        <TrialRing day={day} of={of} />
        <AppChip size="sm" className="h-[23px] px-3 font-normal text-foreground">
          {status}
        </AppChip>
      </div>
      <CardActions primary={primary} secondary={[secondary]} width={width} />
    </HomeCard>
  )
}

/* -------------------------------------------------------------------------- */
/* Results                                                                     */
/* -------------------------------------------------------------------------- */

/** "Total sleep  8.3 to 8.6 h  [Beyond usual]": a measure, its range and a status chip. */
function ResultRow({
  label,
  range,
  status,
  judged = true,
}: {
  label: React.ReactNode
  range: React.ReactNode
  status: React.ReactNode
  /** A measure that is not judged has a grey chip. */
  judged?: boolean
}) {
  return (
    <div role="listitem" className="flex w-full items-center gap-2.5 px-3 py-3.5">
      <span className="min-w-0 flex-1 text-base leading-[1.25] font-medium text-foreground">{label}</span>
      <span className="shrink-0 text-[15px] leading-[1.25] whitespace-nowrap text-subtle">{range}</span>
      <AppChip
        size="sm"
        className={cn(
          "px-3 font-normal shadow-[inset_0_-1px_8px_rgb(0_0_0/0.1)]",
          judged ? undefined : "text-subtle dark:text-subtle"
        )}
      >
        {status}
      </AppChip>
    </div>
  )
}

/** The trial result card: two measures, two notes and three actions. */
function ResultCard({
  sleepRange,
  sleepStatus,
  notes,
}: {
  sleepRange: string
  sleepStatus: string
  notes: Note[]
}) {
  return (
    <HomeCard aria-label="Trial result" className="items-center">
      <CardTitle title="Trial result" description="Magnesium, 28 days, one main result" />
      <div role="list" aria-label="Measures" className="flex w-full flex-col gap-3">
        <ResultRow label="Total sleep" range={sleepRange} status={sleepStatus} />
        <ResultRow label="HRV, SDNN" range="62 to 62 ms" status="Not judged" judged={false} />
      </div>
      <NoteTiles notes={notes} />
      <CardActions primary="Share with my doctor" secondary={["Keep", "Stop"]} />
    </HomeCard>
  )
}

/* -------------------------------------------------------------------------- */
/* Sheet and toast                                                             */
/* -------------------------------------------------------------------------- */

/**
 * The glass sheet that rises over the page and runs off the bottom edge: the
 * violet handle, an 18px title with Close, then its tiles and actions.
 */
function RisingSheet({
  top,
  title,
  children,
}: {
  /** Top edge in px. */
  top: number
  title: string
  children: React.ReactNode
}) {
  return (
    <GlassSurfaceCard
      role="dialog"
      aria-label={title}
      className="absolute inset-x-0 z-50 h-[560px] items-center gap-[15px] rounded-[40px] px-[30px] py-5"
      style={{ top }}
    >
      <span aria-hidden="true" className="h-[7px] w-[149px] shrink-0 rounded-full bg-brand/50 dark:bg-primary/50" />
      <header className="flex w-full items-center justify-between">
        <h2 className="text-lg leading-[1.25] font-medium text-foreground">{title}</h2>
        <button type="button" className="flex h-11 w-12 items-center justify-center rounded-full text-[15px] leading-[1.25] text-brand outline-none hover:opacity-80 focus-visible:ring-2 focus-visible:ring-brand/40 dark:text-primary">
          Close
        </button>
      </header>
      {children}
    </GlassSurfaceCard>
  )
}

/** Dark violet glass note with an Undo ("Trial closed / Magnesium stays on your list"). */
function UndoToast({
  title,
  description,
  onUndo,
  className,
}: {
  title: React.ReactNode
  description: React.ReactNode
  onUndo?: () => void
  className?: string
}) {
  return (
    <GlassCard
      role="status"
      aria-live="polite"
      material="tinted"
      className={cn(
        "flex h-[74px] w-[354px] items-center justify-between rounded-[26px] border-[1.25px] border-white/85 bg-[rgb(51_0_102/0.6)] py-2.5 pr-3 pl-[18px] text-white shadow-[0_14px_36px_rgb(20_0_56/0.38),inset_0_0_30px_rgb(66_0_128/0.2)] backdrop-blur-xl",
        className
      )}
    >
      <div className="flex flex-col gap-0.5 leading-[1.25] whitespace-nowrap">
        <p className="text-[15px] font-medium">{title}</p>
        <p className="text-[13px]">{description}</p>
      </div>
      <button
        type="button"
        onClick={onUndo}
        className="flex h-11 w-12 items-center justify-center rounded-full text-[15px] leading-[1.25] font-medium text-white outline-none hover:opacity-80 focus-visible:ring-2 focus-visible:ring-white/60"
      >
        Undo
      </button>
    </GlassCard>
  )
}

export {
  CardActions,
  CardTitle,
  HomeCard,
  HomePage,
  NoteTiles,
  NotesCard,
  ResultCard,
  ResultRow,
  RisingSheet,
  TrialCard,
  TrialRing,
  UndoToast,
  type Note,
}
