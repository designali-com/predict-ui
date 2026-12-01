"use client"

import * as React from "react"
import { ArrowUpRight, Sparkle, Utensils, Watch } from "lucide-react"

import {
  AppDock,
  BodyFigure,
  BodyHero,
  DialDay,
  Greeting,
  IconTile,
  ListGroup,
  ListRow,
  PredictButton,
  SurfaceCard,
  VioletBackdrop,
} from "@workspace/ui/predict/app"
import { AppGlassBar, AppGlassCircle } from "@workspace/ui/predict/app/app-glass"
import { GridIcon, PredictMark, TodayIcon, TwinIcon } from "@workspace/ui/predict/app/icons"
import { GlassLayer } from "@workspace/ui/components/liquid-glass/glass-layer"
import { cn } from "@workspace/ui/lib/utils"

import { APP_ASSETS } from "../../assets"

// Shared parts of the Today batch (Figma "Proposed Today"): the hero with the
// week on the ring, the age chips, the daily brief over the body, the glow
// cards of the scrolled page and the dock.

/* ------------------------------------------------------------------------ */
/* Hero                                                                     */
/* ------------------------------------------------------------------------ */

const WEEK = ["S", "M", "T", "W", "T", "F", "S"]
const TODAY_INDEX = 3

/**
 * The week on the ring. At rest today is a small lavender disc; `expanded`
 * (a card is open over the hero) makes it the violet disc in a lavender halo.
 */
export function TodayDial({ expanded = false }: { expanded?: boolean }) {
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
            selected={isToday && expanded}
            aria-label={isToday ? "Today, Wednesday" : undefined}
            className={cn(
              isToday && !expanded && "size-8 border-transparent bg-lavender text-[11px] opacity-100",
              isToday && expanded && "size-12 text-2xl ring-[6px] ring-lavender"
            )}
          />
        )
      })}
    </>
  )
}

/** Greeting, ring, week and (optionally) the body render at `bodyTop`. */
export function TodayHero({
  expanded = false,
  bodyTop = 240,
  body = true,
}: {
  expanded?: boolean
  /** 240 at rest, 458 when a notice pushes the body down. */
  bodyTop?: number
  body?: boolean
}) {
  return (
    <>
      <BodyHero dial={<TodayDial expanded={expanded} />} notch={false}>
        {body ? <BodyFigure src={APP_ASSETS.body} style={{ top: bodyTop }} /> : null}
      </BodyHero>
      <Greeting name="Rohan" avatarSrc={APP_ASSETS.avatarRohan} />
    </>
  )
}

/** "Muscle Age, est. 34": a lavender pill over the body. */
export function AgeChip({
  label,
  value,
  className,
  ...props
}: React.ComponentProps<"button"> & { label: string; value: React.ReactNode }) {
  return (
    <button type="button"
      className={cn(
        "absolute z-10 flex h-8 items-center justify-between gap-3 rounded-full bg-lavender px-3 text-sm leading-5 text-foreground shadow-[0_4px_14px_rgb(66_0_128/0.12)] outline-none focus-visible:ring-2 focus-visible:ring-brand/40",
        className
      )}
      {...props}
    >
      <span>{label}</span>
      <span className="tabular-nums">{value}</span>
    </button>
  )
}

/** Both age chips, at their rest positions (or moved by `offset`). */
export function AgeChips({ offset = 0 }: { offset?: number }) {
  return (
    <>
      <AgeChip label="Muscle Age, est." value="34" className="left-[230px] w-[158px]" style={{ top: 352 + offset }} />
      <AgeChip label="Twin Age, est." value="42" className="left-[26px] w-[146px]" style={{ top: 412 + offset }} />
    </>
  )
}

/* ------------------------------------------------------------------------ */
/* Cards over the body                                                      */
/* ------------------------------------------------------------------------ */

/** Translucent lavender glass over the violet body, white text. */
export function BodyCard({ className, ...props }: React.ComponentProps<typeof SurfaceCard>) {
  return (
    <SurfaceCard
      tone="glow"
      radius="md"
      padding="none"
      className={cn(
        "absolute left-[48px] z-10 w-[307px] gap-3 p-[30px] text-white backdrop-blur-md",
        className
      )}
      {...props}
    />
  )
}

/** "Daily brief ↗" header row of the body card. */
export function BriefHeader({ onOpen }: { onOpen?: () => void }) {
  return (
    <div className="flex w-full items-center justify-between">
      <p className="text-base leading-[1.25]">Daily brief</p>
      <button type="button"
        aria-label="Open daily brief"
        onClick={onOpen}
        className="-m-2 flex size-10 items-center justify-center rounded-full outline-none focus-visible:ring-2 focus-visible:ring-white/60"
      >
        <ArrowUpRight className="size-6" strokeWidth={1.5} />
      </button>
    </div>
  )
}

/** The closed daily brief: the trial, Mark taken, next step and last night. */
export function DailyBriefCard({
  className,
  marked = false,
  onMark,
  ...props
}: Omit<React.ComponentProps<typeof SurfaceCard>, "children"> & {
  marked?: boolean
  onMark?: () => void
}) {
  return (
    <BodyCard className={className} {...props}>
      <BriefHeader />
      <p className="text-[22px] leading-[1.25] font-medium">Magnesium trial, day 12 of 28</p>
      <p className="text-sm leading-[1.25]">You started it. Sleep is its main result.</p>
      <PredictButton variant="accent" size="md" className="w-full" onClick={onMark}>
        {marked ? "Marked for today" : "Mark taken"}
      </PredictButton>
      <BriefFooter />
    </BodyCard>
  )
}

/** The two quiet lines at the bottom of the brief. */
export function BriefFooter() {
  return (
    <>
      <p className="text-[13px] leading-[1.25]">Next step: Ask Dr. Mehta about LDL, Thu 3 Dec</p>
      <p className="text-[13px] leading-[1.25]">Last night: 7 h 40 m, 40 min under your usual.</p>
    </>
  )
}

/** The brief once Ease is on. */
export function EaseOnBriefCard({ className, ...props }: Omit<React.ComponentProps<typeof SurfaceCard>, "children">) {
  return (
    <BodyCard className={className} {...props}>
      <BriefHeader />
      <p className="text-[22px] leading-[1.25] font-medium">Ease is on</p>
      <p className="text-sm leading-[1.25]">Lighter targets and calmer reminders until you end it.</p>
      <BriefFooter />
    </BodyCard>
  )
}

/* ------------------------------------------------------------------------ */
/* Cards on the white page                                                  */
/* ------------------------------------------------------------------------ */

/** "Card": lavender at 20% with the violet inner glow, 32px corners. */
export function GlowCard({ className, ...props }: React.ComponentProps<typeof SurfaceCard>) {
  return (
    <SurfaceCard
      tone="glow"
      padding="none"
      className={cn(
        "w-[346px] rounded-[32px] p-6 backdrop-blur-xl shadow-[inset_0_0_30px_rgb(66_0_128/0.2),0_10px_30px_rgb(66_0_128/0.08)]",
        className
      )}
      {...props}
    />
  )
}

/** A text button in violet ("Close", "See all"). */
export function CardTextButton({ className, ...props }: React.ComponentProps<"button">) {
  return (
    <button type="button"
      className={cn(
        "-my-3 flex h-11 items-center rounded-full text-[15px] leading-[1.25] text-brand outline-none hover:opacity-80 focus-visible:ring-2 focus-visible:ring-brand/40 dark:text-primary",
        className
      )}
      {...props}
    />
  )
}

/** A solid lavender card inside a sheet: title, lines, an optional action. */
export function InsetCard({
  title,
  className,
  children,
  ...props
}: Omit<React.ComponentProps<"section">, "title"> & { title: React.ReactNode }) {
  return (
    <section
      className={cn("flex w-full flex-col items-start gap-1.5 rounded-[19px] bg-lavender px-[18px] py-3.5 text-foreground", className)}
      {...props}
    >
      <h3 className="text-[17px] leading-[1.2] font-medium">{title}</h3>
      {children}
    </section>
  )
}

export function InsetText({ className, ...props }: React.ComponentProps<"p">) {
  return <p className={cn("text-sm leading-5 text-subtle", className)} {...props} />
}

/** The notice above the body when no readings arrive. */
export function NoReadingsNotice({
  title,
  body,
  action,
  onAction,
}: {
  title: string
  body: string
  action: string
  onAction?: () => void
}) {
  return (
    <GlowCard role="status" className="absolute top-[242px] left-1/2 z-10 -translate-x-1/2 gap-4">
      <div className="flex w-full items-center gap-2.5">
        <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-lavender text-brand dark:text-primary">
          <Watch className="size-5" strokeWidth={2} />
        </span>
        <h2 className="min-w-0 flex-1 text-lg leading-[1.25] font-medium">{title}</h2>
      </div>
      <p className="w-full text-sm leading-[1.25] text-subtle">{body}</p>
      <PredictButton size="md" block className="mt-1" onClick={onAction}>
        {action}
      </PredictButton>
    </GlowCard>
  )
}

/* ------------------------------------------------------------------------ */
/* Score, rows, marks and bars                                              */
/* ------------------------------------------------------------------------ */

/** The thick violet ring with the score in it (96px). */
export function ScoreDial({ value, size = 96 }: { value: number; size?: number }) {
  const stroke = 13
  const r = (size - stroke) / 2
  const c = 2 * Math.PI * r
  return (
    <div className="relative flex shrink-0 items-center justify-center" style={{ width: size, height: size }}>
      <svg aria-hidden width={size} height={size} viewBox={`0 0 ${size} ${size}`} className="absolute inset-0 -rotate-90">
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" strokeWidth={stroke} className="stroke-lavender" />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          strokeWidth={stroke}
          strokeDasharray={`${(c * value) / 100} ${c}`}
          className="stroke-brand dark:stroke-primary"
        />
      </svg>
      <span className="relative text-[27px] leading-none font-medium tabular-nums">{value}</span>
    </div>
  )
}

/** "Daily score 80": the top card of the scrolled page. */
export function DailyScoreGlowCard() {
  return (
    <GlowCard className="items-center gap-4">
      <div className="flex w-full items-center justify-between">
        <div className="flex w-[161px] flex-col gap-1.5 leading-[1.25]">
          <h2 className="text-xl">Daily score</h2>
          <p className="text-sm">4 of 5 in your usual range. Sleep was outside it.</p>
          <p className="text-xs text-subtle">Apple Watch, last night</p>
        </div>
        <ScoreDial value={80} />
      </div>
      <p className="w-full text-xs leading-[1.25] text-subtle">A wellness score, not a diagnosis.</p>
      <PredictButton variant="accent" size="md" block className="h-10">
        What moved it
      </PredictButton>
    </GlowCard>
  )
}

/** The two things due today. */
function DueRows() {
  return (
    <ListGroup className="w-full">
      <ListRow
        leading={
          <IconTile>
            <Sparkle />
          </IconTile>
        }
        title="Magnesium trial"
        meta="Day 12"
      />
      <ListRow
        leading={
          <IconTile>
            <Utensils />
          </IconTile>
        }
        title="Lunch"
        meta="Now"
      />
    </ListGroup>
  )
}

/** Title and grey line at the top of a list card, with an optional action. */
function ListCardHeading({ title, line, action }: { title: string; line: string; action?: React.ReactNode }) {
  return (
    <>
      <div className="flex w-full items-center justify-between px-2">
        <h2 className="text-xl leading-[1.25]">{title}</h2>
        {action}
      </div>
      <p className="ps-2 text-[13px] leading-[1.25] text-subtle">{line}</p>
    </>
  )
}

/** "Due now / 2 due today": Magnesium trial and Lunch. */
export function DueNowCard() {
  return (
    <GlowCard className="items-start gap-[7px]">
      <ListCardHeading
        title="Due now"
        line="2 due today"
        action={<CardTextButton className="text-sm font-medium">See all</CardTextButton>}
      />
      <DueRows />
    </GlowCard>
  )
}

/** The Last night card cut off at the bottom of the first scroll. */
export function LastNightRowsCard() {
  return (
    <GlowCard className="items-start gap-[7px]">
      <ListCardHeading title="Last night" line="4 of 5 in your usual range. Sleep was 40 min under." />
      <DueRows />
    </GlowCard>
  )
}

/** The next step as a slim card: "Ask Dr. Mehta about LDL ↗". */
export function NextStepRow() {
  return (
    <SurfaceCard
      tone="glow"
      padding="none"
      className="w-[346px] rounded-[32px] backdrop-blur-xl shadow-[inset_0_0_30px_rgb(66_0_128/0.2),0_10px_30px_rgb(66_0_128/0.08)]"
    >
      <button type="button" className="flex w-full items-center justify-between rounded-[32px] px-6 py-3 text-start outline-none focus-visible:ring-2 focus-visible:ring-brand/40">
        <span className="flex w-[187px] flex-col gap-1.5">
          <span className="text-sm font-medium">Ask Dr. Mehta about LDL</span>
          <span className="text-xs">Thu, 3 Dec, video visit</span>
        </span>
        <span className="flex flex-col items-end gap-2">
          <span className="text-[11px]">10:30 am</span>
          <ArrowUpRight className="size-5 text-brand dark:text-primary" strokeWidth={1.5} />
        </span>
      </button>
    </SurfaceCard>
  )
}

type Mark = {
  label: string
  value: string
  /** Top of the dot inside the 56px usual capsule (or below it). */
  dot: number
  /** Last night's reading sits outside the capsule, drawn larger and darker. */
  outside?: boolean
  /** A change from zero (wrist temperature): a line instead of a capsule. */
  zero?: boolean
}

const LAST_NIGHT: Mark[] = [
  { label: "Sleep", value: "7 h 40 m", dot: 59, outside: true },
  { label: "Heart", value: "58", dot: 26 },
  { label: "HRV", value: "62", dot: 15 },
  { label: "Breathing", value: "14", dot: 23 },
  { label: "Wrist", value: "+0.1", dot: 0, zero: true },
]

/** Five measures against your usual: capsules, dots, labels and readings. */
export function FiveMarks({ marks = LAST_NIGHT }: { marks?: Mark[] }) {
  return (
    <div
      role="img"
      aria-label="Last night: sleep 7 h 40 m, under your usual. Heart 58, HRV 62, breathing 14, wrist +0.1, all in your usual range."
      className="flex w-full items-start justify-between"
    >
      {marks.map((mark) => (
        <div key={mark.label} className="flex flex-col items-center">
          <div className={cn("relative w-7", mark.zero ? "h-[63px]" : "h-20")}>
            {mark.zero ? (
              <span className="absolute top-[11px] left-0 h-px w-7 bg-brand/60 dark:bg-primary/60" />
            ) : (
              <span className="absolute inset-x-0 top-0 h-14 rounded-[10px] bg-brand/10 dark:bg-white/10" />
            )}
            <span
              className={cn(
                "absolute left-1/2 -translate-x-1/2 rounded-full",
                mark.outside ? "size-3.5 bg-brand dark:bg-primary" : "size-2.5 bg-brand/60 dark:bg-primary/70"
              )}
              style={{ top: mark.dot }}
            />
          </div>
          <span className="text-[13px] leading-[1.25] whitespace-nowrap">{mark.label}</span>
          <span className="text-[13px] leading-[1.25] font-medium whitespace-nowrap">{mark.value}</span>
        </div>
      ))}
    </div>
  )
}

/** "Last night" with its five marks, the first card of the second scroll. */
export function LastNightMarksCard() {
  return (
    <GlowCard className="items-center gap-4">
      <div className="flex w-full flex-col gap-1.5 leading-[1.25]">
        <h2 className="text-xl">Last night</h2>
        <p className="w-[161px] text-sm">4 of 5 in your usual range. Sleep was 40 min under.</p>
      </div>
      <FiveMarks />
    </GlowCard>
  )
}

/** Vertical bars, half violet with the strong ones in full violet. */
function Bars({
  bars,
  className,
  barClassName,
  strongClassName,
  label,
}: {
  bars: { h: number; strong?: boolean }[]
  className?: string
  barClassName?: string
  /** Extra classes on the strong bars. */
  strongClassName?: string
  label: string
}) {
  return (
    <div role="img" aria-label={label} className={cn("flex w-full justify-between", className)}>
      {bars.map((bar, i) => (
        <span
          key={i}
          className={cn(
            bar.strong ? "bg-brand dark:bg-primary" : "bg-brand/50 dark:bg-primary/50",
            barClassName,
            bar.strong && strongClassName
          )}
          style={{ height: bar.h }}
        />
      ))}
    </div>
  )
}

const STEP_BARS = [32, 22, 44, 15, 28, 31, 30, 32, 22, 44, 15, 28, 31, 30].map((h, i) => ({
  h,
  strong: i === 6 || i === 13,
}))

const BP_BARS: { h: number; strong?: boolean }[] = [
  { h: 52 }, { h: 34, strong: true }, { h: 34 }, { h: 24 }, { h: 40, strong: true }, { h: 34 },
  { h: 58 }, { h: 34, strong: true }, { h: 40 }, { h: 24 }, { h: 34, strong: true }, { h: 52, strong: true },
  { h: 28 }, { h: 18 }, { h: 34, strong: true }, { h: 28 }, { h: 58 }, { h: 52, strong: true },
]

/** A centred metric tile: name, big reading, bars and when. */
function MetricTile({
  name,
  value,
  unit,
  when,
  children,
}: {
  name: string
  value: string
  unit?: string
  when: string
  children: React.ReactNode
}) {
  return (
    <GlowCard className="items-center justify-between gap-2.5 text-center">
      <p className="text-[15px] leading-[1.25]">{name}</p>
      <p className="text-[32px] leading-[1.25] font-medium tabular-nums">{value}</p>
      {unit ? <p className="text-[13px] leading-[1.25] text-subtle">{unit}</p> : null}
      {children}
      <p className="text-[13px] leading-[1.25] text-subtle">{when}</p>
    </GlowCard>
  )
}

export function StepsTile() {
  return (
    <MetricTile name="Steps" value="8,420" when="Yesterday">
      <Bars
        label="Steps for the last 14 days"
        bars={STEP_BARS}
        className="w-[292px] items-end px-0.5"
        barClassName="w-3 rounded-t-[4px]"
      />
    </MetricTile>
  )
}

export function BloodPressureTile() {
  return (
    <MetricTile name="Blood pressure" value="120/80" unit="mmHg" when="Today, 7:30 am">
      <Bars
        label="Blood pressure readings, systolic and diastolic"
        bars={BP_BARS}
        className="h-[66px] items-center py-1.5"
        barClassName="w-1.5 rounded-[3px]"
        strongClassName="w-2 rounded-[4px]"
      />
    </MetricTile>
  )
}

/* ------------------------------------------------------------------------ */
/* Pages and dock                                                           */
/* ------------------------------------------------------------------------ */

/** The scrolled Today page: greeting, then cards 16px apart. */
export function ScrolledToday({ children }: { children: React.ReactNode }) {
  return (
    <>
      <div className="absolute inset-0 overflow-y-auto [scrollbar-width:none]">
        <Greeting name="Rohan" avatarSrc={APP_ASSETS.avatarRohan} />
        <div className="flex flex-col items-center gap-4 pt-[29px] pb-[120px]">{children}</div>
      </div>
      <VioletBackdrop variant="fade" className="z-30" />
      <TodayDock menuOpen />
    </>
  )
}

/**
 * The dock. At rest it is the kit's AppDock on Today; `menuOpen` shows the
 * everything menu pressed (a violet disc) and Today in lavender.
 */
export function TodayDock({ menuOpen = false, onMenu }: { menuOpen?: boolean; onMenu?: () => void }) {
  if (!menuOpen) return <AppDock active="today" onMenu={onMenu} />
  return (
    <nav
      aria-label="Main"
      className="absolute bottom-5 left-1/2 z-40 flex h-[60px] w-[311px] -translate-x-1/2 items-center justify-between"
    >
      <AppGlassCircle
        aria-label="Everything"
        aria-expanded
        onClick={onMenu}
        className="bg-white/90 dark:bg-white/10"
      >
        <span
          data-glass-host=""
          className="relative flex size-12 items-center justify-center rounded-full bg-brand text-white shadow-[inset_0_4px_6px_rgb(255_255_255/0.4),inset_0_-1px_8px_rgb(255_255_255/0.2)]"
        >
          <GlassLayer material="tinted" />
          <GridIcon />
        </span>
      </AppGlassCircle>

      <AppGlassBar className="flex h-[60px] w-[181px] items-center justify-center gap-[5px] bg-white/90 pr-3.5 pl-3 dark:bg-white/10">
        <button type="button"
          aria-label="Today"
          aria-current="page"
          className="flex h-12 items-center justify-center gap-1 rounded-full bg-lavender px-[18px] text-base leading-6 text-foreground outline-none focus-visible:ring-2 focus-visible:ring-brand/40"
        >
          <span>Today</span>
          <TodayIcon filled />
        </button>
        <button type="button"
          aria-label="Twin"
          className="flex h-10 items-center justify-center rounded-full px-4 text-foreground outline-none focus-visible:ring-2 focus-visible:ring-brand/40"
        >
          <TwinIcon />
        </button>
      </AppGlassBar>

      <AppGlassCircle aria-label="Ask PREDICT" className="bg-white/90 dark:bg-white/10">
        <PredictMark className="h-[20px] w-[18px] text-foreground" />
      </AppGlassCircle>
    </nav>
  )
}

