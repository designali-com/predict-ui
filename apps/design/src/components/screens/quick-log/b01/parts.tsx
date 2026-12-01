"use client"

import * as React from "react"
import {
  Slider,
  SliderControl,
  SliderIndicator,
  SliderThumb,
  SliderTrack,
} from "@ui-sdk/react/slider"
import {
  Activity,
  ArrowLeft,
  ArrowUpRight,
  ChevronLeft,
  Droplet,
  Ellipsis,
  FileText,
  Gauge,
  Heart,
  MessageCircle,
  Mic,
  Pill,
  Thermometer,
  Utensils,
  type LucideIcon,
} from "lucide-react"
import { cn } from "@workspace/ui/lib/utils"

import { GlassCard } from "@workspace/ui/components/liquid-glass/glass-card"
import { GlassLayer } from "@workspace/ui/components/liquid-glass/glass-layer"
import { AppGlassBar, AppGlassCircle } from "@workspace/ui/predict/app/app-glass"
import { VioletBackdrop } from "@workspace/ui/predict/app/app-page"
import { BodyHero, DialMarker, Greeting } from "@workspace/ui/predict/app/body-hero"
import { GridIcon, PredictMark, TodayIcon, TwinIcon } from "@workspace/ui/predict/app/icons"
import { PredictButton } from "@workspace/ui/predict/app/predict-button"

import { APP_ASSETS } from "../../assets"
import { Screen } from "../../screen"

// Shared parts of the "Proposed quick log · glass pod" frames: Today with the
// body, the week on the ring, the dock whose PREDICT button opens the glass
// log pod, and the cards the pod opens into.

/* -------------------------------------------------------------------------- */
/* The week on the ring                                                        */
/* -------------------------------------------------------------------------- */

/** Mon to Sun around Wednesday, at the angles the Today frames use. */
const WEEK = [
  { label: "S", name: "Sunday", angle: -55.5 },
  { label: "M", name: "Monday", angle: -36.5 },
  { label: "T", name: "Tuesday", angle: -18.5 },
  { label: "W", name: "Wednesday", angle: 0 },
  { label: "T", name: "Thursday", angle: 18.5 },
  { label: "F", name: "Friday", angle: 36.5 },
  { label: "S", name: "Saturday", angle: 55.5 },
] as const

/** The small 32px days of Today, Wednesday picked out in lavender. */
function WeekDial({ selected = 3 }: { selected?: number }) {
  return (
    <>
      {WEEK.map((day, index) => (
        <DialMarker key={day.name} step={day.angle / 16}>
          <button
            type="button"
            aria-label={day.name}
            aria-pressed={index === selected}
            className={cn(
              "flex size-8 items-center justify-center rounded-full text-[10.5px] leading-[21px] text-foreground outline-none focus-visible:ring-2 focus-visible:ring-brand/40",
              index === selected ? "bg-lavender" : "border border-[#e2e2e2] bg-background dark:border-white/15"
            )}
          >
            {day.label}
          </button>
        </DialMarker>
      ))}
    </>
  )
}

/** The bigger days after a log: kept days carry a dot, the days ahead are faint. */
function KeptWeekDial({ selected = 3 }: { selected?: number }) {
  return (
    <>
      {WEEK.map((day, index) => {
        const isSelected = index === selected
        const kept = index <= selected
        return (
          <DialMarker key={day.name} step={index - selected}>
            <button
              type="button"
              aria-label={`${day.name}${kept ? ", logged" : ""}`}
              aria-pressed={isSelected}
              className={cn(
                "relative flex flex-col items-center justify-center rounded-full font-medium outline-none focus-visible:ring-2 focus-visible:ring-brand/40",
                isSelected
                  ? "size-[46px] bg-brand text-[17px] text-white"
                  : "size-10 border border-[#e2e2e2] bg-background text-sm text-foreground dark:border-white/15",
                !kept && "opacity-35"
              )}
            >
              <span className="leading-[1.25]">{day.label}</span>
              {kept ? (
                <span
                  aria-hidden="true"
                  className={cn("mt-0.5 size-1 rounded-full", isSelected ? "bg-white" : "bg-brand dark:bg-primary")}
                />
              ) : null}
            </button>
          </DialMarker>
        )
      })}
    </>
  )
}

/* -------------------------------------------------------------------------- */
/* Dock                                                                        */
/* -------------------------------------------------------------------------- */

type DockAsk = "rest" | "open" | "card"

/**
 * The Today dock of these frames. `today` is the Today tab's fill (violet at
 * rest, lavender while the pod is up); `ask` is the PREDICT button: at rest,
 * pressed open (a violet disc), or behind an open card (a lavender disc).
 */
function QuickLogDock({
  today = "brand",
  ask = "rest",
  secondIcon,
  secondLabel = "Twin",
  onAsk,
}: {
  today?: "brand" | "soft"
  ask?: DockAsk
  /** Replaces the Twin icon (the clinician's patients). */
  secondIcon?: React.ReactNode
  secondLabel?: string
  onAsk?: () => void
}) {
  const brand = today === "brand"
  return (
    <nav
      aria-label="Main"
      className="absolute bottom-5 left-1/2 z-40 flex h-[60px] w-[311px] -translate-x-1/2 items-center justify-between"
    >
      <AppGlassCircle aria-label="Everything" className="bg-white/90 dark:bg-white/10">
        <GridIcon />
      </AppGlassCircle>

      <AppGlassBar className="flex h-[60px] w-[181px] items-center justify-center gap-[5px] bg-white/90 pr-3.5 pl-3 dark:bg-white/10">
        <button type="button"
          aria-label="Today"
          aria-current="page"
          data-glass-host=""
          className={cn(
            "relative flex h-12 items-center justify-center gap-1 rounded-full px-[18px] text-base leading-6 outline-none focus-visible:ring-2 focus-visible:ring-brand/40",
            brand
              ? "bg-brand text-white shadow-[inset_0_4px_6px_rgb(255_255_255/0.4),inset_0_-1px_8px_rgb(255_255_255/0.2)]"
              : "bg-lavender text-foreground shadow-[inset_0_4px_6px_rgb(255_255_255/0.4),inset_0_-1px_8px_rgb(255_255_255/0.2)]"
          )}
        >
          <GlassLayer material="tinted" />
          <span>Today</span>
          <TodayIcon filled className={brand ? "text-white" : "text-foreground"} />
        </button>
        <button type="button"
          aria-label={secondLabel}
          className="flex h-10 items-center justify-center rounded-full px-4 text-foreground outline-none focus-visible:ring-2 focus-visible:ring-brand/40 [&_svg]:size-5"
        >
          {secondIcon ?? <TwinIcon />}
        </button>
      </AppGlassBar>

      <AppGlassCircle
        aria-label="Log or ask PREDICT"
        aria-expanded={ask !== "rest"}
        onClick={onAsk}
        className="bg-white/90 dark:bg-white/10"
      >
        {ask === "rest" ? (
          <PredictMark className="h-[20px] w-[18px] text-foreground" />
        ) : (
          <span
            data-glass-host=""
            className={cn(
              "relative flex size-12 items-center justify-center rounded-full shadow-[inset_0_4px_6px_rgb(255_255_255/0.4),inset_0_-1px_8px_rgb(255_255_255/0.2)]",
              ask === "open" ? "bg-brand text-white" : "bg-lavender text-brand dark:text-primary"
            )}
          >
            <GlassLayer material="tinted" />
            <PredictMark className="relative h-[20px] w-[18px]" />
          </span>
        )}
      </AppGlassCircle>
    </nav>
  )
}

/* -------------------------------------------------------------------------- */
/* Today scene                                                                 */
/* -------------------------------------------------------------------------- */

/** "Muscle Age, est. 34" and "Twin Age, est. 42" on the body. */
function AgePills({ top = 352, rightLeft = 230 }: { top?: number; rightLeft?: number }) {
  const pill = "absolute z-10 h-8 justify-between px-3 text-sm leading-5 font-normal text-foreground"
  return (
    <>
      <PredictButton variant="soft" size="sm" className={cn(pill, "w-[158px]")} style={{ top, left: rightLeft }}>
        <span>Muscle Age, est.</span>
        <span>34</span>
      </PredictButton>
      <PredictButton variant="soft" size="sm" className={cn(pill, "left-[26px] w-[146px]")} style={{ top: top + 60 }}>
        <span>Twin Age, est.</span>
        <span>42</span>
      </PredictButton>
    </>
  )
}

/**
 * Today: greeting, the ring with the week, the glowing body, the age pills
 * and the dock. Put the card (pod, log card, daily brief) in `children`.
 */
function TodayScene({
  dial = "week",
  pills = 352,
  today,
  ask,
  onAsk,
  children,
}: {
  /** `kept` is the ring after a log, with the notch and the hint to go back. */
  dial?: "week" | "kept"
  /** Top of the Muscle Age pill, or `false` to hide both. */
  pills?: number | false
  today?: "brand" | "soft"
  ask?: DockAsk
  onAsk?: () => void
  children?: React.ReactNode
}) {
  return (
    <Screen>
      <BodyHero
        src={APP_ASSETS.body}
        notch={dial === "kept"}
        dial={dial === "kept" ? <KeptWeekDial /> : <WeekDial />}
      />
      {dial === "kept" ? (
        <ChevronLeft aria-hidden="true" className="absolute top-[110px] left-[158px] size-5 text-foreground" />
      ) : null}
      <VioletBackdrop variant="glow" className="z-0" />
      <Greeting name="Rohan" avatarSrc={APP_ASSETS.avatarRohan} />
      {pills !== false ? <AgePills top={pills} /> : null}
      {children}
      <QuickLogDock today={today} ask={ask} onAsk={onAsk} />
    </Screen>
  )
}

/* -------------------------------------------------------------------------- */
/* The glass pod and its cards                                                 */
/* -------------------------------------------------------------------------- */

/**
 * The 307px card of lavender glass the pod and every log card sit in, its
 * bottom 13px above the dock. White text over the body.
 */
function PodGlass({
  className,
  children,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <GlassCard
      tint={0.2}
      optics={{ tintColor: "#ebe6fe" }}
      className={cn("absolute bottom-[89px] left-12 z-20 w-[307px] overflow-hidden rounded-[24px]", className)}
      {...props}
    >
      <div className="relative flex flex-col items-center text-white">{children}</div>
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-[inherit] shadow-[inset_0_0_30px_rgb(66_0_128/0.2)]"
      />
    </GlassCard>
  )
}

/** A log card: the glass with 30px padding and 12px between its parts. */
function LogCard({
  label,
  className,
  children,
}: {
  label: string
  className?: string
  children: React.ReactNode
}) {
  return (
    <PodGlass role="dialog" aria-label={label}>
      <div className={cn("flex w-full flex-col items-center gap-3 p-[30px]", className)}>{children}</div>
    </PodGlass>
  )
}

/** "🍴 Food … Close": the icon and title of a log card, with Close. */
function LogCardHeader({
  icon: Icon,
  title,
  onClose,
}: {
  icon: LucideIcon
  title: string
  onClose?: () => void
}) {
  return (
    <header className="flex w-full items-center justify-between">
      <span className="flex items-center gap-2">
        <Icon aria-hidden="true" className="size-5" strokeWidth={1.75} />
        <h2 className="text-lg leading-[1.25] font-medium">{title}</h2>
      </span>
      <button type="button"
        onClick={onClose}
        className="flex h-11 w-12 items-center justify-end rounded-full text-[15px] leading-[1.25] outline-none hover:opacity-80 focus-visible:ring-2 focus-visible:ring-white/60"
      >
        Close
      </button>
    </header>
  )
}

/** A 48px row of white glass inside a card: "Type · Strength". */
function FieldRow({
  label,
  value,
  onClick,
}: {
  label: string
  value: string
  onClick?: () => void
}) {
  return (
    <button type="button"
      onClick={onClick}
      className="flex h-12 w-full items-center justify-between rounded-full border border-white/22 bg-white/14 px-[18px] leading-[1.25] whitespace-nowrap text-white outline-none transition-colors hover:bg-white/20 focus-visible:ring-2 focus-visible:ring-white/60"
    >
      <span className="text-sm">{label}</span>
      <span className="text-[15px]">{value}</span>
    </button>
  )
}

/** The lavender action at the foot of a card ("Save", "Add drink"). */
function CardAction({ children, onClick }: { children: React.ReactNode; onClick?: () => void }) {
  return (
    <PredictButton variant="accent" block onClick={onClick} className="text-base">
      {children}
    </PredictButton>
  )
}

/* -------------------------------------------------------------------------- */
/* Pod menu                                                                    */
/* -------------------------------------------------------------------------- */

type PodTop = { key: string; label: string; icon: LucideIcon }
type PodRow = { key: string; label: string; detail?: string; icon: LucideIcon }

/**
 * The open pod: three round buttons (Chat, Voice, More or Back), then the
 * logs as 48px pills. `highlight` rings one item, `selected` fills it lavender
 * as the finger slides onto it.
 */
function PodMenu({
  top,
  rows,
  highlight,
  selected,
  bordered = false,
  onSelect,
}: {
  top: PodTop[]
  rows: PodRow[]
  highlight?: string
  selected?: string
  /** Draw the thin rim on every row (the second page). */
  bordered?: boolean
  onSelect?: (key: string) => void
}) {
  return (
    <PodGlass role="menu" aria-label="Log">
      <div className="flex w-full flex-col gap-1.5 p-3">
        <div className="flex w-full gap-1.5">
          {top.map(({ key, label, icon: Icon }) => (
            <button type="button"
              key={key}
              role="menuitem"
              onClick={() => onSelect?.(key)}
              className={cn(
                "flex h-14 min-w-px flex-1 flex-col items-center justify-center gap-1 rounded-[24px] bg-white/14 text-white outline-none transition-colors hover:bg-white/20 focus-visible:ring-2 focus-visible:ring-white/60",
                highlight === key && "border border-white/50 bg-white/15"
              )}
            >
              <Icon aria-hidden="true" className="size-5" strokeWidth={1.75} />
              <span className="text-xs leading-[1.2] font-medium">{label}</span>
            </button>
          ))}
        </div>
        {rows.map(({ key, label, detail, icon: Icon }) => {
          const isSelected = selected === key
          return (
            <button type="button"
              key={key}
              role="menuitem"
              onClick={() => onSelect?.(key)}
              className={cn(
                "flex h-12 w-full items-center gap-2.5 rounded-full pr-[18px] pl-3.5 text-start outline-none transition-colors focus-visible:ring-2 focus-visible:ring-white/60",
                isSelected
                  ? "bg-lavender text-foreground"
                  : cn("bg-white/14 text-white hover:bg-white/20", bordered && "border border-white/22 bg-white/12"),
                highlight === key && "border-[1.25px] border-white/70 bg-white/15"
              )}
            >
              <Icon aria-hidden="true" className="size-5 shrink-0" strokeWidth={1.75} />
              <span className="flex flex-col gap-px whitespace-nowrap">
                <span className="text-[15px] leading-[1.25] font-medium">{label}</span>
                {detail ? <span className="text-xs leading-[1.2]">{detail}</span> : null}
              </span>
            </button>
          )
        })}
      </div>
    </PodGlass>
  )
}

/** The pod's first page. */
const POD_MAIN: { top: PodTop[]; rows: PodRow[] } = {
  top: [
    { key: "chat", label: "Chat", icon: MessageCircle },
    { key: "voice", label: "Voice", icon: Mic },
    { key: "more", label: "More", icon: Ellipsis },
  ],
  rows: [
    { key: "report", label: "Report", icon: FileText },
    { key: "exercise", label: "Exercise", icon: Activity },
    { key: "mood", label: "Mood", icon: Heart },
    { key: "food", label: "Food", detail: "Lunch, now", icon: Utensils },
  ],
}

/** The pod after More: the rarer logs, and Back. */
const POD_MORE: { top: PodTop[]; rows: PodRow[] } = {
  top: [
    { key: "chat", label: "Chat", icon: MessageCircle },
    { key: "voice", label: "Voice", icon: Mic },
    { key: "back", label: "Back", icon: ArrowLeft },
  ],
  rows: [
    { key: "symptom", label: "Symptom", icon: Thermometer },
    { key: "reading", label: "Reading", icon: Gauge },
    { key: "drink", label: "Drink", icon: Droplet },
    { key: "dose", label: "Dose", detail: "Due today", icon: Pill },
  ],
}

/* -------------------------------------------------------------------------- */
/* Daily brief, mood slider, saved toast                                       */
/* -------------------------------------------------------------------------- */

/** Today's daily brief card: the magnesium trial with Mark taken. */
function DailyBriefCard() {
  const [taken, setTaken] = React.useState(false)
  return (
    <PodGlass>
      <div className="flex w-full flex-col items-center gap-3 p-[30px]">
        <header className="flex w-full items-center justify-between">
          <h2 className="text-base leading-[1.25]">Daily brief</h2>
          <ArrowUpRight aria-hidden="true" className="size-6" strokeWidth={1.25} />
        </header>
        <p className="w-full text-[22px] leading-[1.25] font-medium">Magnesium trial, day 12 of 28</p>
        <p className="w-full text-sm leading-[1.25]">You started it. Sleep is its main result.</p>
        <PredictButton variant="accent" size="md" block aria-pressed={taken} onClick={() => setTaken(true)}>
          {taken ? "Taken" : "Mark taken"}
        </PredictButton>
        <p className="w-full text-[13px] leading-[1.25]">Next step: Ask Dr. Mehta about LDL, Thu 3 Dec</p>
        <p className="w-full text-[13px] leading-[1.25]">Last night: 7 h 40 m, 40 min under your usual.</p>
      </div>
    </PodGlass>
  )
}

const MOODS = ["Low", "Okay", "Good", "Great"] as const

/** The mood scale: a lavender track, filled violet up to the thumb. */
function MoodSlider() {
  const [value, setValue] = React.useState(18)
  const mood = MOODS[Math.min(MOODS.length - 1, Math.floor(value / 25))]
  return (
    <>
      <Slider
        value={value}
        onValueChange={(next) => setValue(Array.isArray(next) ? (next[0] ?? 0) : next)}
        className="w-[248px]"
      >
        <SliderControl className="flex h-[45px] w-full items-end pb-1.5">
          <SliderTrack className="relative h-[21px] w-full rounded-full bg-lavender">
            <SliderIndicator className="absolute inset-y-0 rounded-full bg-brand" />
            <SliderThumb
              aria-label="Mood today"
              aria-valuetext={mood}
              className="absolute top-1/2 size-[34px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white bg-brand shadow-[0_4px_4px_rgb(0_0_0/0.1)] outline-none has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-white/70"
            />
          </SliderTrack>
        </SliderControl>
      </Slider>
      <p aria-live="polite" className="text-[15px] leading-[1.25] font-medium">
        {mood}
      </p>
    </>
  )
}

/** "Lunch saved / About 24 g, 52 of 110 g today" with Undo and Edit. */
function SavedToast() {
  return (
    <div
      role="status"
      aria-live="polite"
      className="absolute top-[703px] left-6 z-30 flex w-[354px] items-center justify-between overflow-hidden rounded-[26px] border-[1.25px] border-white/85 bg-[linear-gradient(rgb(235_229_255/0.2),rgb(235_229_255/0.2)),linear-gradient(rgb(51_0_102/0.6),rgb(51_0_102/0.6))] py-2.5 pr-3 pl-[18px] text-white shadow-[0_14px_36px_rgb(20_0_56/0.38),inset_0_0_30px_rgb(66_0_128/0.2)] backdrop-blur-xl"
    >
      <div className="flex flex-col gap-0.5 leading-[1.25] whitespace-nowrap">
        <p className="text-[15px] font-medium">Lunch saved</p>
        <p className="text-[13px]">About 24 g, 52 of 110 g today</p>
      </div>
      <div className="flex gap-1 text-[15px] leading-[1.25] font-medium">
        {["Undo", "Edit"].map((action) => (
          <button type="button"
            key={action}
            className="flex h-11 min-w-10 items-center justify-center rounded-full px-1 outline-none hover:opacity-80 focus-visible:ring-2 focus-visible:ring-white/60"
          >
            {action}
          </button>
        ))}
      </div>
    </div>
  )
}

export {
  AgePills,
  CardAction,
  DailyBriefCard,
  FieldRow,
  KeptWeekDial,
  LogCard,
  LogCardHeader,
  MoodSlider,
  PodGlass,
  PodMenu,
  POD_MAIN,
  POD_MORE,
  QuickLogDock,
  SavedToast,
  TodayScene,
  WeekDial,
  type PodRow,
  type PodTop,
}
