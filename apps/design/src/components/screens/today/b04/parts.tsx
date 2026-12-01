"use client"

import * as React from "react"
import { ArrowUpRight, Check, ChevronRight } from "lucide-react"

import { cn } from "@workspace/ui/lib/utils"
import {
  AppDock,
  AppToast,
  BodyFigure,
  BodyHero,
  DialMarker,
  Greeting,
  PredictButton,
  VioletBackdrop,
} from "@workspace/ui/predict/app"

import { APP_ASSETS } from "../../assets"
import { Screen } from "../../screen"
import { AgeChip, DailyBriefCard } from "../b01/parts"
import { TopCard } from "../b02/parts"

// Shared parts of the "Proposed Today" day-card frames: the Today page with the
// week turned to a day, the glass day card laid over the ring, its tinted rows,
// logged rows, the calendar month and the dark undo toast.

/* -------------------------------------------------------------------------- */
/* The week on the ring                                                        */
/* -------------------------------------------------------------------------- */

/** Ring angles of the six days around the selected one, as the frames place them. */
const RING_ANGLES = [-54.58, -33.35, -15, 15, 30, 60]

/** Labels around each selected day, in RING_ANGLES order (copy from the frames). */
const WEEKS: Record<string, string[]> = {
  W: ["S", "M", "T", "T", "F", "S"],
  T: ["S", "S", "M", "W", "T", "S"],
  M: ["S", "S", "S", "T", "W", "S"],
  S: ["S", "F", "S", "M", "T", "S"],
}

/** The week on the ring, turned so `day` sits at the top in the violet halo. */
function RingWeek({ day = "W", dayName }: { day?: keyof typeof WEEKS; dayName?: string }) {
  const labels = WEEKS[day] ?? WEEKS.W!
  return (
    <>
      {RING_ANGLES.map((angle, i) => (
        <DialMarker key={i} step={angle / 16}>
          <button
            type="button"
            className="flex size-8 items-center justify-center rounded-full border border-black/10 bg-background text-[10.5px] leading-none text-foreground outline-none focus-visible:ring-2 focus-visible:ring-brand/40 dark:border-white/15"
          >
            {labels[i]}
          </button>
        </DialMarker>
      ))}
      <DialMarker step={0} tilt={false} className="-mt-1.5">
        <span
          aria-current="date"
          aria-label={dayName}
          className="flex size-[60px] items-center justify-center rounded-full bg-lavender"
        >
          <span className="flex size-12 items-center justify-center rounded-full bg-brand text-2xl leading-none text-white shadow-[inset_0_4px_6px_rgb(255_255_255/0.4),inset_0_-1px_8px_rgb(255_255_255/0.2)]">
            {day}
          </span>
        </span>
      </DialMarker>
    </>
  )
}

/* -------------------------------------------------------------------------- */
/* The Today page                                                              */
/* -------------------------------------------------------------------------- */

type TodaySceneProps = {
  /** Top of the body render: 240 at rest, lower while a day card is open. */
  bodyTop?: number
  day?: keyof typeof WEEKS
  dayName?: string
  /** Age chip tops and the Muscle Age left edge. */
  chips?: { muscle: number; twin: number; muscleLeft?: number }
  /** Show the closed daily brief over the body. */
  brief?: boolean
  children?: React.ReactNode
}

function TodayScene({
  bodyTop = 240,
  day = "W",
  dayName = "Wednesday",
  chips = { muscle: 372, twin: 432 },
  brief = true,
  children,
}: TodaySceneProps) {
  const [marked, setMarked] = React.useState(false)
  return (
    <Screen>
      <VioletBackdrop />
      <BodyFigure src={APP_ASSETS.body} style={{ top: bodyTop }} />
      <BodyHero notch={false} dial={<RingWeek day={day} dayName={dayName} />} />
      <Greeting name="Rohan" avatarSrc={APP_ASSETS.avatarRohan} />
      <AgeChip
        label="Muscle Age, est."
        value="34"
        className="w-[158px]"
        style={{ left: chips.muscleLeft ?? 220, top: chips.muscle }}
      />
      <AgeChip label="Twin Age, est." value="42" className="left-[26px] w-[146px]" style={{ top: chips.twin }} />
      {brief ? (
        <DailyBriefCard className="top-[484px]" marked={marked} onMark={() => setMarked((m) => !m)} />
      ) : null}
      {children}
      <AppDock active="today" />
    </Screen>
  )
}

/* -------------------------------------------------------------------------- */
/* The day card                                                                */
/* -------------------------------------------------------------------------- */

/** The glass card over the ring: the day's date and a "Today" chip, then rows. */
function DayCard({
  title,
  className,
  children,
  ...props
}: Omit<React.ComponentProps<typeof TopCard>, "title"> & { title: React.ReactNode }) {
  return (
    <TopCard role="dialog" aria-label={typeof title === "string" ? title : undefined} className={cn("items-stretch", className)} {...props}>
      <div className="flex w-full items-center justify-between gap-3">
        <h2 className="text-[19px] leading-[1.25] font-medium whitespace-nowrap">{title}</h2>
        <PredictButton variant="accent" size="sm" className="h-[38px] font-medium">
          Today
        </PredictButton>
      </div>
      {children}
    </TopCard>
  )
}

/** A lavender row in the day card: a checked item, a night, a score. */
function TintRow({
  title,
  text,
  checked = false,
  open = false,
  className,
}: {
  title: React.ReactNode
  text: React.ReactNode
  /** White disc with a tick before the text. */
  checked?: boolean
  /** An arrow after the text: the row opens its metric. */
  open?: boolean
  className?: string
}) {
  const content = (
    <>
      {checked ? (
        <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-background text-brand dark:text-primary">
          <Check className="size-5" strokeWidth={1.75} aria-hidden />
        </span>
      ) : null}
      <span className="flex min-w-0 flex-1 flex-col gap-0.5 text-left leading-[1.25]">
        <span className="text-base font-medium text-foreground">{title}</span>
        <span className="text-[13px] text-subtle">{text}</span>
      </span>
      {open ? <ArrowUpRight className="size-5 shrink-0 text-brand dark:text-primary" strokeWidth={1.5} aria-hidden /> : null}
    </>
  )
  const base = cn(
    "flex w-full items-center gap-3 rounded-[18px] bg-lavender px-3.5 py-[11px] dark:bg-white/10",
    className
  )
  return open ? (
    <button type="button" className={cn(base, "outline-none focus-visible:ring-2 focus-visible:ring-brand/40")}>
      {content}
    </button>
  ) : (
    <div className={base}>{content}</div>
  )
}

/** "Logged" and, for days you can still add to, "Add something". */
function LoggedHeader({ add = true, center = false }: { add?: boolean; center?: boolean }) {
  if (!add) return <p className={cn("text-[13px] leading-[1.25] text-subtle", center && "text-center")}>Logged</p>
  return (
    <div className="flex w-full items-center justify-between">
      <p className="text-[13px] leading-[1.25] text-subtle">Logged</p>
      <PredictButton variant="accent" size="sm" className="h-[41px] font-medium">
        Add something
      </PredictButton>
    </div>
  )
}

/** One thing logged that day: icon disc, name, note and a chevron. */
function LogRow({
  icon,
  title,
  text,
  onClick,
}: {
  icon: React.ReactNode
  title: React.ReactNode
  text: React.ReactNode
  onClick?: () => void
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="flex w-full items-center gap-3 rounded-[18px] px-2.5 py-1 text-left outline-none hover:bg-lavender/40 focus-visible:ring-2 focus-visible:ring-brand/40"
    >
      <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-lavender text-brand dark:bg-white/10 dark:text-primary [&_svg]:size-5">
        {icon}
      </span>
      <span className="flex min-w-0 flex-1 flex-col leading-[1.25]">
        <span className="text-[15px] font-medium text-foreground">{title}</span>
        <span className="text-[13px] text-subtle">{text}</span>
      </span>
      <ChevronRight className="size-4 shrink-0 text-subtle" strokeWidth={1.75} aria-hidden />
    </button>
  )
}

function CardNote({ className, ...props }: React.ComponentProps<"p">) {
  return <p className={cn("w-full text-[13px] leading-[1.25] text-subtle", className)} {...props} />
}

/* -------------------------------------------------------------------------- */
/* Toast                                                                       */
/* -------------------------------------------------------------------------- */

/** Deep violet glass toast with one action ("Lunch deleted … Undo"). */
function UndoToast({
  title,
  text,
  action = "Undo",
  onAction,
  className,
}: {
  title: React.ReactNode
  text: React.ReactNode
  action?: string
  onAction?: () => void
  className?: string
}) {
  return (
    <AppToast
      className={cn(
        "absolute left-6 z-40 w-[354px] border-[1.25px] border-white/85 bg-[linear-gradient(rgb(235_229_255/0.2),rgb(235_229_255/0.2)),linear-gradient(rgb(51_0_102/0.6),rgb(51_0_102/0.6))] py-2.5 pr-3 pl-[18px] text-white shadow-[inset_0_0_30px_rgb(66_0_128/0.2),0_14px_36px_rgb(20_0_56/0.38)] dark:bg-[linear-gradient(rgb(235_229_255/0.2),rgb(235_229_255/0.2)),linear-gradient(rgb(51_0_102/0.6),rgb(51_0_102/0.6))] dark:border-white/30",
        className
      )}
    >
      <div className="flex flex-col gap-0.5 leading-[1.25] whitespace-nowrap">
        <p className="text-[15px] font-medium">{title}</p>
        <p className="text-[13px]">{text}</p>
      </div>
      <button
        type="button"
        onClick={onAction}
        className="flex h-11 w-12 items-center justify-center rounded-full text-[15px] font-medium outline-none focus-visible:ring-2 focus-visible:ring-white/60"
      >
        {action}
      </button>
    </AppToast>
  )
}

export {
  CardNote,
  DayCard,
  LogRow,
  LoggedHeader,
  RingWeek,
  TintRow,
  TodayScene,
  UndoToast,
  type TodaySceneProps,
}
