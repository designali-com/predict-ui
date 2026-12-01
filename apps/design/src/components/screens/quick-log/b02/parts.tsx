"use client"

import * as React from "react"
import {
  Activity,
  Camera,
  Ellipsis,
  FileText,
  Heart,
  MessageCircle,
  Mic,
  Utensils,
  type LucideIcon,
} from "lucide-react"

import { cn } from "@workspace/ui/lib/utils"
import { GlassCard, GlassLayer } from "@workspace/ui/components/liquid-glass"
import {
  AppGlassBar,
  AppGlassCircle,
} from "@workspace/ui/predict/app/app-glass"
import { BodyHero, Greeting, pointOnRing } from "@workspace/ui/predict/app/body-hero"
import { GridIcon, PredictMark, TodayIcon, TwinIcon } from "@workspace/ui/predict/app/icons"
import { PredictButton } from "@workspace/ui/predict/app/predict-button"

import { APP_ASSETS } from "../../assets"

// Shared parts of the quick log batch: Today with the glass log pod, its
// cards, the saved toast and the day sheet of a past day.

/* -------------------------------------------------------------------------- */
/* Today: greeting, ring of days, body, age chips                              */
/* -------------------------------------------------------------------------- */

export type RingDay = { label: string; angle: number }

/** The week around Wednesday, as the ring shows it. */
export const WEEK_WED: RingDay[] = [
  { label: "S", angle: -54.58 },
  { label: "M", angle: -33.35 },
  { label: "T", angle: -15 },
  { label: "W", angle: 0 },
  { label: "T", angle: 15 },
  { label: "F", angle: 30 },
  { label: "S", angle: 60 },
]

/** The ring turned back to Friday 20 November. */
export const WEEK_FRI: RingDay[] = [
  { label: "S", angle: -54.58 },
  { label: "W", angle: -33.35 },
  { label: "T", angle: -15 },
  { label: "F", angle: 0 },
  { label: "S", angle: 15 },
  { label: "S", angle: 30 },
  { label: "S", angle: 60 },
]

/**
 * The days on the ring. `large` is a past day picked from the ring: a violet
 * disc in a lavender halo. Otherwise the selected day is a small lavender disc.
 */
function RingDays({ days, large = false }: { days: RingDay[]; large?: boolean }) {
  return (
    <>
      {days.map(({ label, angle }, index) => {
        const { x, y } = pointOnRing(angle)
        const selected = angle === 0
        if (selected && large) {
          return (
            <button
              key={index}
              type="button"
              aria-pressed
              aria-label={`${label}, selected`}
              className="absolute flex size-[60px] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-lavender outline-none focus-visible:ring-2 focus-visible:ring-brand/40"
              style={{ left: x, top: y - 6 }}
            >
              <span
                data-glass-host=""
                className="relative flex size-12 items-center justify-center rounded-full bg-brand text-2xl text-white shadow-[inset_0_4px_6px_rgb(255_255_255/0.4),inset_0_-1px_8px_rgb(255_255_255/0.2)]"
              >
                <GlassLayer material="tinted" />
                {label}
              </span>
            </button>
          )
        }
        return (
          <button
            key={index}
            type="button"
            aria-pressed={selected}
            className={cn(
              "absolute flex size-8 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full text-[10.5px] leading-none text-foreground outline-none focus-visible:ring-2 focus-visible:ring-brand/40",
              selected
                ? "bg-lavender"
                : "border border-[#e2e2e2] bg-background dark:border-white/15"
            )}
            style={{ left: x, top: y, rotate: `${angle}deg` }}
          >
            {label}
          </button>
        )
      })}
    </>
  )
}

/** Lavender "Muscle Age, est. 34" and "Twin Age, est. 42" chips on the body. */
export function AgeChips({ top }: { top: number }) {
  return (
    <>
      <PredictButton
        variant="soft"
        size="sm"
        className="absolute left-[230px] z-10 h-8 w-[158px] justify-between px-3 text-sm leading-5"
        style={{ top }}
      >
        <span>Muscle Age, est.</span>
        <span>34</span>
      </PredictButton>
      <PredictButton
        variant="soft"
        size="sm"
        className="absolute left-[26px] z-10 h-8 w-[146px] justify-between px-3 text-sm leading-5"
        style={{ top: top + 60 }}
      >
        <span>Twin Age, est.</span>
        <span>42</span>
      </PredictButton>
    </>
  )
}

/**
 * Top of Today: greeting, the ring of days and (optionally) the glowing body,
 * over the violet glow rising from the bottom.
 */
export function TodayHero({
  days = WEEK_WED,
  largeDay = false,
  body = true,
}: {
  days?: RingDay[]
  largeDay?: boolean
  body?: boolean
}) {
  return (
    <>
      <BodyHero
        src={body ? APP_ASSETS.body : undefined}
        notch={false}
        dial={<RingDays days={days} large={largeDay} />}
      >
        <div
          aria-hidden="true"
          className="absolute top-[719px] left-[-95px] size-[593px] rounded-full bg-brand blur-[100px]"
        />
      </BodyHero>
      <Greeting name="Rohan" avatarSrc={APP_ASSETS.avatarRohan} />
    </>
  )
}

/* -------------------------------------------------------------------------- */
/* Dock                                                                        */
/* -------------------------------------------------------------------------- */

/**
 * The dock of this flow: the everything menu, Today / Twin, and the quick log
 * button. `tone` colours the selected tab; `logOpen` shows the log button
 * pressed in, as while the pod is open or a log was just saved.
 */
export function QuickLogDock({
  active = "today",
  tone = "brand",
  logOpen = false,
}: {
  active?: "today" | "twin"
  tone?: "brand" | "lavender"
  logOpen?: boolean
}) {
  const tabs = [
    { value: "today" as const, label: "Today", Icon: TodayIcon },
    { value: "twin" as const, label: "Twin", Icon: TwinIcon },
  ]
  return (
    <nav
      aria-label="Main"
      className="absolute bottom-5 left-1/2 z-40 flex h-[60px] w-[311px] -translate-x-1/2 items-center justify-between"
    >
      <AppGlassCircle aria-label="Everything" className="bg-white/90 dark:bg-white/10">
        <GridIcon />
      </AppGlassCircle>

      <AppGlassBar className="flex h-[60px] w-[181px] items-center justify-center gap-[5px] bg-white/90 pr-3.5 pl-3 dark:bg-white/10">
        {tabs.map(({ value, label, Icon }) => {
          const selected = active === value
          return (
            <button type="button"
              key={value}
              aria-label={label}
              aria-current={selected ? "page" : undefined}
              data-glass-host={selected ? "" : undefined}
              className={cn(
                "relative flex items-center justify-center gap-1 rounded-full outline-none focus-visible:ring-2 focus-visible:ring-brand/40",
                selected
                  ? cn(
                      "h-12 px-[18px] text-base leading-6 shadow-[inset_0_4px_6px_rgb(255_255_255/0.4),inset_0_-1px_8px_rgb(255_255_255/0.2)]",
                      tone === "brand" ? "bg-brand text-white" : "bg-lavender text-foreground",
                      value === "twin" && "w-[110px]"
                    )
                  : "h-10 px-4 text-foreground"
              )}
            >
              {selected ? <GlassLayer material="tinted" /> : null}
              {selected ? <span>{label}</span> : null}
              <Icon filled={selected && value === "today"} />
            </button>
          )
        })}
      </AppGlassBar>

      <AppGlassCircle
        aria-label="Quick log"
        aria-expanded={logOpen}
        className="bg-white/90 dark:bg-white/10"
      >
        {logOpen ? (
          <span
            data-glass-host=""
            className="relative flex size-12 items-center justify-center rounded-full bg-brand text-white shadow-[inset_0_4px_6px_rgb(255_255_255/0.4),inset_0_-1px_8px_rgb(255_255_255/0.2)]"
          >
            <GlassLayer material="tinted" />
            <PredictMark className="h-[20px] w-[18px]" />
          </span>
        ) : (
          <PredictMark className="h-[20px] w-[18px] text-foreground" />
        )}
      </AppGlassCircle>
    </nav>
  )
}

/* -------------------------------------------------------------------------- */
/* The log pod                                                                 */
/* -------------------------------------------------------------------------- */

const innerGlow = (
  <span
    aria-hidden="true"
    className="pointer-events-none absolute inset-0 z-10 rounded-[inherit] shadow-[inset_0_0_30px_rgb(66_0_128/0.2)]"
  />
)

type PodTone = "dark" | "light" | "solid"

const PodToneContext = React.createContext<PodTone>("dark")

/**
 * The floating glass pod, 307px wide above the dock. `dark` sits on the body
 * (white text on violet glass), `light` on a white page, `solid` is the
 * Reduce Transparency look: no glass, a plain lavender surface.
 */
export function LogPod({
  tone = "dark",
  className,
  children,
  ...props
}: React.ComponentProps<"section"> & { tone?: PodTone }) {
  const content = (
    <section className="relative z-20 flex flex-col gap-3" {...props}>
      {children}
    </section>
  )
  const frame = cn(
    "absolute left-1/2 z-30 w-[307px] -translate-x-1/2 overflow-hidden rounded-[24px]",
    className
  )
  return (
    <PodToneContext.Provider value={tone}>
      {tone === "solid" ? (
        <div className={cn(frame, "bg-[#f7f4ff] text-foreground dark:bg-[#1d1330]")}>
          {content}
          {innerGlow}
        </div>
      ) : tone === "light" ? (
        <GlassCard tint={0.55} className={cn(frame, "text-foreground!")}>
          {content}
          {innerGlow}
        </GlassCard>
      ) : (
        <GlassCard
          material="tinted"
          className={cn(frame, "bg-[rgb(104_58_168/0.5)] text-white backdrop-blur-xl")}
        >
          {content}
          {innerGlow}
        </GlassCard>
      )}
    </PodToneContext.Provider>
  )
}

/** Pod padding for a card ("Reading", "Symptom"…): 30px all round. */
export const podCardPadding = "p-[30px]"

/** "⏲ Reading ……… Close" */
export function PodHeader({
  icon: Icon,
  title,
  closeMuted = false,
}: {
  icon: LucideIcon
  title: string
  closeMuted?: boolean
}) {
  return (
    <header className="flex items-center justify-between">
      <span className="flex items-center gap-2">
        <Icon className="size-5" strokeWidth={1.6} aria-hidden="true" />
        <h2 className="text-lg leading-[1.25] font-medium">{title}</h2>
      </span>
      <button type="button"
        className={cn(
          "flex h-11 w-12 items-center justify-end rounded-full text-[15px] leading-[1.25] outline-none hover:opacity-80 focus-visible:ring-2 focus-visible:ring-current/40",
          closeMuted && "opacity-50"
        )}
      >
        Close
      </button>
    </header>
  )
}

/** A translucent pill inside the pod, for a field or a chip. Glass, tinted by its own fill. */
export function PodPill({
  className,
  children,
  ...props
}: React.ComponentProps<"button">) {
  const tone = React.useContext(PodToneContext)
  return (
    <button
      type="button"
      data-glass-host=""
      className={cn(
        "relative flex items-center rounded-full border text-[15px] leading-[1.25] outline-none focus-visible:ring-2 focus-visible:ring-current/40",
        tone === "dark"
          ? "border-white/22 bg-white/14 text-white"
          : "border-white/30 bg-white/14 text-foreground dark:border-white/15 dark:bg-white/8",
        className
      )}
      {...props}
    >
      <GlassLayer material="tinted" optics={{ inner: 0.35, fresnel: 0.6 }} />
      {children}
    </button>
  )
}

/** "Reading ……… Blood pressure" */
export function PodField({ label, value }: { label: string; value: string }) {
  return (
    <PodPill className="h-12 w-full justify-between px-[18px]">
      <span className="text-sm">{label}</span>
      <span>{value}</span>
    </PodPill>
  )
}

/** The pod's main action: lavender with violet text. */
export function PodAction({ className, ...props }: React.ComponentProps<typeof PredictButton>) {
  return <PredictButton variant="accent" block className={cn("dark:text-brand", className)} {...props} />
}

/* -------------------------------------------------------------------------- */
/* The pod menu: Chat, Voice, More, and what you can log                       */
/* -------------------------------------------------------------------------- */

function MenuTile({ icon: Icon, label }: { icon: LucideIcon; label: string }) {
  return (
    <button
      type="button"
      data-glass-host=""
      className="relative flex h-14 flex-1 flex-col items-center justify-center gap-1 rounded-[24px] bg-black/5 text-xs leading-[1.2] font-medium text-foreground outline-none focus-visible:ring-2 focus-visible:ring-brand/40 dark:bg-white/8"
    >
      <GlassLayer material="tinted" optics={{ inner: 0.35, fresnel: 0.6 }} />
      <Icon className="size-5" strokeWidth={1.6} aria-hidden="true" />
      {label}
    </button>
  )
}

function MenuRow({
  icon: Icon,
  label,
  hint,
}: {
  icon: LucideIcon
  label: string
  hint?: string
}) {
  return (
    <button
      type="button"
      data-glass-host=""
      className="relative flex h-12 w-full items-center gap-2.5 rounded-full bg-black/5 pr-[18px] pl-3.5 text-left text-foreground outline-none focus-visible:ring-2 focus-visible:ring-brand/40 dark:bg-white/8"
    >
      <GlassLayer material="tinted" optics={{ inner: 0.35, fresnel: 0.6 }} />
      <Icon className="size-5" strokeWidth={1.6} aria-hidden="true" />
      <span className="flex flex-col gap-px">
        <span className="text-[15px] leading-[1.25] font-medium">{label}</span>
        {hint ? <span className="text-xs leading-[1.2]">{hint}</span> : null}
      </span>
    </button>
  )
}

/** The open pod: three tiles, then Report, Exercise, Mood and Food. */
export function PodMenu({ tone = "light" }: { tone?: PodTone }) {
  return (
    <LogPod tone={tone} aria-label="Quick log" className="bottom-[99px] h-[301px] p-3">
      <div className="flex gap-1.5">
        <MenuTile icon={MessageCircle} label="Chat" />
        <MenuTile icon={Mic} label="Voice" />
        <MenuTile icon={Ellipsis} label="More" />
      </div>
      <div className="-mt-1.5 flex flex-col gap-1.5">
        <MenuRow icon={FileText} label="Report" />
        <MenuRow icon={Activity} label="Exercise" />
        <MenuRow icon={Heart} label="Mood" />
        <MenuRow icon={Utensils} label="Food" hint="Lunch, now" />
      </div>
    </LogPod>
  )
}

/* -------------------------------------------------------------------------- */
/* Daily brief and the saved toast                                             */
/* -------------------------------------------------------------------------- */

/** "Daily brief / Magnesium trial, day 12 of 28" on the body, cut off by the toast. */
export function DailyBriefCard({ arrow }: { arrow: React.ReactNode }) {
  return (
    <LogPod tone="dark" aria-label="Daily brief" className="top-[476px] h-[304px] p-[30px]">
      <header className="flex items-center justify-between">
        <p className="text-base leading-[1.25]">Daily brief</p>
        {arrow}
      </header>
      <p className="text-[22px] leading-[1.25] font-medium">Magnesium trial, day 12 of 28</p>
      <p className="text-sm leading-[1.25]">You started it. Sleep is its main result.</p>
      <PodAction size="md" className="w-[279px] self-center">
        Mark taken
      </PodAction>
      <p className="text-[13px] leading-[1.25]">Next step: Ask Dr. Mehta about LDL, Thu 3 Dec</p>
      <p className="text-[13px] leading-[1.25]">Last night: 7 h 40 m, 40 min under your usual.</p>
    </LogPod>
  )
}

/** The violet glass toast above the dock: "Strength saved" with Undo and Edit. */
export function SavedToast({
  title,
  description,
  actions = ["Undo", "Edit"],
  top = 705,
}: {
  title: string
  description: string
  actions?: string[]
  top?: number
}) {
  return (
    <GlassCard
      material="tinted"
      role="status"
      aria-live="polite"
      className="absolute left-6 z-40 flex w-[354px] items-center justify-between overflow-hidden rounded-[26px] border-[1.25px] border-white/85 bg-[rgb(51_0_102/0.6)] py-2.5 pr-3 pl-[18px] text-white shadow-[0_14px_36px_rgb(20_0_56/0.38)] backdrop-blur-xl dark:border-white/30"
      style={{ top }}
    >
      <div className="relative z-20 flex flex-col gap-0.5 leading-[1.25] whitespace-nowrap">
        <p className="text-[15px] font-medium">{title}</p>
        <p className="text-[13px]">{description}</p>
      </div>
      <div className="relative z-20 flex gap-1">
        {actions.map((action) => (
          <button type="button"
            key={action}
            className="flex h-11 min-w-10 items-center justify-center rounded-full px-1 text-[15px] leading-[1.25] font-medium outline-none hover:opacity-80 focus-visible:ring-2 focus-visible:ring-white/50"
          >
            {action}
          </button>
        ))}
      </div>
      {innerGlow}
    </GlassCard>
  )
}

/* -------------------------------------------------------------------------- */
/* The day sheet of a day picked on the ring                                   */
/* -------------------------------------------------------------------------- */

/** The frosted card under the ring with one day's trial, night and logs. */
export function DaySheet({
  date,
  height,
  children,
}: {
  date: string
  height: number
  children: React.ReactNode
}) {
  return (
    <GlassCard
      tint={0.6}
      aria-label={date}
      className="absolute top-[240px] left-7 z-20 w-[346px] overflow-hidden rounded-[32px] p-6 text-foreground!"
      style={{ height }}
    >
      <div className="relative z-20 flex h-full flex-col justify-between">
        <header className="flex items-center justify-between">
          <h2 className="text-[19px] leading-[1.25] font-medium">{date}</h2>
          <button type="button" className="rounded-full bg-lavender px-4 py-2.5 text-sm leading-[1.25] font-medium text-brand outline-none focus-visible:ring-2 focus-visible:ring-brand/40 dark:text-primary">
            Today
          </button>
        </header>
        {children}
      </div>
      {innerGlow}
    </GlassCard>
  )
}

/** A lavender row in the day sheet ("Magnesium trial, day 11 of 28 / Taken"). */
export function DayTint({
  title,
  detail,
  lead,
  trail,
}: {
  title: string
  detail: string
  lead?: React.ReactNode
  trail?: React.ReactNode
}) {
  return (
    <div className="flex w-full items-center gap-3 rounded-[18px] bg-lavender px-3.5 py-[11px]">
      {lead}
      <div className="flex min-w-0 flex-1 flex-col gap-0.5 leading-[1.25]">
        <p className="text-base font-medium text-foreground">{title}</p>
        <p className="text-[13px] text-muted-foreground">{detail}</p>
      </div>
      {trail}
    </div>
  )
}

/** Friday 20 November on the ring: nothing logged, no night from the watch. */
export function FridaySheet() {
  return (
    <DaySheet date="Friday, 20 November" height={349}>
      <DayTint
        title="Magnesium trial, day 7 of 28"
        detail="Open"
        lead={
          <span
            aria-hidden="true"
            className="size-9 shrink-0 rounded-full border-[1.5px] border-dashed border-brand dark:border-primary"
          />
        }
      />
      <DayTint title="No night from your Apple Watch" detail="Nothing arrived for this night." />
      <p className="text-sm leading-[1.25] text-muted-foreground">Nothing logged on this day.</p>
      <PredictButton variant="accent" size="md" className="w-[298px] self-center dark:text-brand">
        Add something
      </PredictButton>
      <p className="text-sm leading-[1.25] text-muted-foreground">
        Anything you add now is marked added later.
      </p>
    </DaySheet>
  )
}

/** "What did you have?" with Say it and Take a photo, inside the light pod. */
export function FoodInput({
  defaultValue,
  placeholder = "What did you have?",
}: {
  defaultValue?: string
  placeholder?: string
}) {
  const id = React.useId()
  return (
    <div className="flex h-[50px] w-full items-center gap-2.5 rounded-full border border-white/22 bg-white/14 pr-[18px] pl-3.5 dark:border-white/15 dark:bg-white/8">
      <label htmlFor={id} className="sr-only">
        What did you have?
      </label>
      <input
        id={id}
        defaultValue={defaultValue}
        placeholder={placeholder}
        className="min-w-0 flex-1 bg-transparent text-[15px] leading-[1.25] text-foreground outline-none placeholder:text-foreground"
      />
      <button type="button" aria-label="Say it" className="rounded-full outline-none focus-visible:ring-2 focus-visible:ring-brand/40">
        <Mic className="size-5" strokeWidth={1.6} aria-hidden="true" />
      </button>
      <button type="button" aria-label="Take a photo" className="rounded-full outline-none focus-visible:ring-2 focus-visible:ring-brand/40">
        <Camera className="size-5" strokeWidth={1.6} aria-hidden="true" />
      </button>
    </div>
  )
}
