"use client"

import * as React from "react"
import { ArrowUpRight, ChevronRight } from "lucide-react"

import { GlassCard, GlassTabs } from "@workspace/ui/components/liquid-glass"
import { cn } from "@workspace/ui/lib/utils"
import {
  AppDock,
  BodyFigure,
  BodyHero,
  DialDay,
  GlassSurfaceCard,
  Greeting,
  PageLead,
  PageTitle,
  PredictMark,
  StatusBar,
  VioletBackdrop,
} from "@workspace/ui/predict/app"
import { ShareSwitch } from "@workspace/ui/predict/app/family"

import { APP_ASSETS } from "../../assets"
import { Screen } from "../../screen"

// Shared parts of the "Reference layouts > Phone views" batch: the splash, the
// start pages (mark at the top, violet glow at the bottom), the Today hero with
// its glass cards over the body, and the Twin home with the age clock.

/* -------------------------------------------------------------------------- */
/* Start                                                                       */
/* -------------------------------------------------------------------------- */

/** The splash: only the PREDICT mark, 90 × 101, in the middle of a white page. */
export function SplashScreen() {
  return (
    <Screen>
      <div className="flex flex-1 items-center justify-center">
        <PredictMark aria-hidden={false} aria-label="PREDICT" role="img" className="h-[101px] w-[90px] text-brand dark:text-primary" />
      </div>
    </Screen>
  )
}

/** A start page: status bar, the violet glow, the 64 × 72 mark at y = 82. Place content absolutely. */
export function StartPage({ children }: { children: React.ReactNode }) {
  return (
    <Screen>
      <VioletBackdrop />
      <StatusBar />
      <PredictMark className="absolute top-[82px] left-1/2 -translate-x-1/2 text-brand dark:text-primary" />
      {children}
    </Screen>
  )
}

/** The centred 40px title and its 16px line, from `top`. */
export function StartHeading({
  title,
  lead,
  top,
  leadTop,
  titleWidth = 248,
}: {
  title: React.ReactNode
  lead: React.ReactNode
  top: number
  /** Top of the line under the title. */
  leadTop: number
  titleWidth?: number
}) {
  return (
    <>
      <PageTitle
        className="absolute left-1/2 -translate-x-1/2 text-center"
        style={{ top, width: titleWidth }}
      >
        {title}
      </PageTitle>
      <PageLead className="absolute left-1/2 w-[313px] -translate-x-1/2 text-center" style={{ top: leadTop }}>
        {lead}
      </PageLead>
    </>
  )
}

/** A 290px block centred at `top`, for fields and buttons. */
export function StartSlot({
  top,
  className,
  children,
}: {
  top: number
  className?: string
  children: React.ReactNode
}) {
  return (
    <div className={cn("absolute left-1/2 w-[290px] -translate-x-1/2", className)} style={{ top }}>
      {children}
    </div>
  )
}

/** White underlined link on the violet glow ("resend otp?", "Read the full notice"). */
export function GlowLink({ className, ...props }: React.ComponentProps<"button">) {
  return (
    <button
      type="button"
      className={cn(
        "rounded-sm text-base text-white underline decoration-from-font underline-offset-2 outline-none hover:opacity-80 focus-visible:ring-2 focus-visible:ring-white/60",
        className
      )}
      {...props}
    />
  )
}

/* -------------------------------------------------------------------------- */
/* Glass cards                                                                 */
/* -------------------------------------------------------------------------- */

const innerGlow = (
  <span
    aria-hidden
    className="pointer-events-none absolute inset-0 z-10 rounded-[inherit] shadow-[inset_0_0_30px_rgb(66_0_128/0.2)] dark:shadow-[inset_0_0_30px_rgb(180_140_255/0.18)]"
  />
)

/** "Card | PREDICT": frosted glass over lavender at 20% with the violet inner glow. */
export function LavenderGlassCard({
  className,
  innerClassName,
  style,
  children,
}: {
  className?: string
  innerClassName?: string
  style?: React.CSSProperties
  children: React.ReactNode
}) {
  return (
    <GlassCard
      tint={0.6}
      className={cn("relative overflow-hidden rounded-[40px] bg-lavender/20 text-foreground!", className)}
      style={style}
    >
      <div className={cn("relative z-20 flex h-full flex-col", innerClassName)}>{children}</div>
      {innerGlow}
    </GlassCard>
  )
}

/** A consent line and its switch inside the choices card (12px text). */
export function ChoiceSwitch({ label, defaultChecked }: { label: string; defaultChecked?: boolean }) {
  return (
    <ShareSwitch
      label={label}
      defaultChecked={defaultChecked}
      className="h-7 gap-6 [&>span:first-child]:text-xs [&>span:first-child]:leading-[14px]"
    />
  )
}

/* -------------------------------------------------------------------------- */
/* Today                                                                       */
/* -------------------------------------------------------------------------- */

const WEEK = ["S", "M", "T", "W", "T", "F", "S"]
const TODAY_INDEX = 3

/** The week on the ring. At rest Wednesday is a small lavender disc; `expanded` makes it violet in a halo. */
function TodayDial({ expanded }: { expanded: boolean }) {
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
              "opacity-100",
              !isToday && "size-8 text-[10.5px]",
              isToday && !expanded && "size-8 border-transparent bg-lavender text-[10.5px]",
              isToday && expanded && "size-12 text-2xl font-normal ring-[6px] ring-lavender"
            )}
          />
        )
      })}
    </>
  )
}

/**
 * Today: greeting, the week on the ring, the body at `bodyTop` (or none), the
 * violet glow and the dock. Cards go in `children`.
 */
export function TodayPage({
  expanded = false,
  bodyTop = 240,
  children,
}: {
  expanded?: boolean
  /** Top of the body render; `null` hides it. */
  bodyTop?: number | null
  children?: React.ReactNode
}) {
  return (
    <Screen>
      <div
        aria-hidden
        className="pointer-events-none absolute bottom-[-438px] left-[-95px] -z-10 size-[593px] rounded-full bg-brand blur-[100px]"
      />
      <BodyHero dial={<TodayDial expanded={expanded} />} notch={false}>
        {bodyTop !== null ? <BodyFigure src={APP_ASSETS.body} style={{ top: bodyTop }} /> : null}
      </BodyHero>
      <Greeting name="Rohan" avatarSrc={APP_ASSETS.avatarRohan} />
      {children}
      <AppDock active="today" />
    </Screen>
  )
}

/** "Muscle Age 34": a lavender pill over the body. */
export function AgeChip({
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
    <button
      type="button"
      className={cn(
        "absolute z-10 flex h-8 items-center justify-between rounded-full bg-lavender px-3 text-sm leading-5 text-foreground outline-none focus-visible:ring-2 focus-visible:ring-brand/40",
        className
      )}
      style={style}
    >
      <span>{label}</span>
      <span className="tabular-nums">{value}</span>
    </button>
  )
}

/** The big frosted card over Today (Blood report, Muscle age, Your score, Your streak). */
export function TodayGlassCard({
  top,
  height,
  className,
  children,
}: {
  top: number
  height: number
  className?: string
  children: React.ReactNode
}) {
  return (
    <GlassSurfaceCard
      className={cn("absolute left-3 z-10 w-[378px] overflow-hidden rounded-[40px] p-7", className)}
      style={{ top, height }}
    >
      {children}
    </GlassSurfaceCard>
  )
}

/** The ↗ that opens a card's own page. */
export function OpenButton({ label, className }: { label: string; className?: string }) {
  return (
    <button
      type="button"
      aria-label={label}
      className={cn(
        "-m-2.5 flex size-11 shrink-0 items-center justify-center rounded-full outline-none hover:bg-lavender/40 focus-visible:ring-2 focus-visible:ring-brand/40",
        className
      )}
    >
      <ArrowUpRight className="size-6" strokeWidth={1.5} />
    </button>
  )
}

/** Title (21px) with a small line under it and the ↗. */
export function CardTitleRow({ title, line, openLabel }: { title: string; line: string; openLabel: string }) {
  return (
    <div className="flex w-full items-start justify-between gap-3">
      <div className="flex flex-col gap-1.5">
        <h2 className="text-[21px] leading-[1.2] font-normal">{title}</h2>
        <p className="text-xs leading-[1.25]">{line}</p>
      </div>
      <OpenButton label={openLabel} />
    </div>
  )
}

/** The big number and what it means ("58 of 61 in range", "40 9 years older"). */
export function BigNumber({ value, caption }: { value: string; caption: string }) {
  return (
    <p className="flex items-baseline gap-3 leading-none">
      <span className="text-[88px] tracking-tight tabular-nums">{value}</span>
      <span className="text-sm">{caption}</span>
    </p>
  )
}

/** A marker row: name, a line, a chevron and the value at the bottom right. */
export function MarkerRow({
  title,
  line,
  value,
  strong = false,
}: {
  title: React.ReactNode
  line: React.ReactNode
  value: React.ReactNode
  /** Bold value (Muscle age). */
  strong?: boolean
}) {
  return (
    <button
      type="button"
      className="-mx-2 flex w-[calc(100%+16px)] items-stretch justify-between gap-3 rounded-[16px] px-2 py-1 text-start outline-none transition-colors hover:bg-lavender/40 focus-visible:ring-2 focus-visible:ring-brand/40"
    >
      <span className="flex min-w-0 flex-col gap-1.5">
        <span className="text-[21px] leading-[1.2]">{title}</span>
        <span className="text-xs leading-[1.25]">{line}</span>
      </span>
      <span className="flex shrink-0 flex-col items-end justify-between gap-1">
        <ChevronRight aria-hidden className="size-6" strokeWidth={1.5} />
        <span className={cn("text-xs leading-[1.25] whitespace-nowrap tabular-nums", strong && "font-semibold")}>
          {value}
        </span>
      </span>
    </button>
  )
}

/** A big ring (Your score, Your streak): lavender track, violet progress from the top. */
export function BigRing({
  fraction,
  value,
  caption,
  label,
}: {
  fraction: number
  value: React.ReactNode
  caption: React.ReactNode
  label: string
}) {
  const size = 236
  const stroke = 26
  const r = (size - stroke) / 2
  const length = 2 * Math.PI * r
  return (
    <div role="img" aria-label={label} className="relative mx-auto size-[236px]">
      <svg aria-hidden width={size} height={size} viewBox={`0 0 ${size} ${size}`} fill="none" className="-rotate-[100deg]">
        <circle cx={size / 2} cy={size / 2} r={r} stroke="var(--lavender)" strokeWidth={stroke} className="dark:stroke-white/15" />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          stroke="var(--brand)"
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={`${Math.round(length * fraction * 100) / 100} ${Math.round(length * 100) / 100}`}
          className="dark:stroke-primary"
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center gap-2">
        <span className="text-[56px] leading-none font-medium tabular-nums">{value}</span>
        <span className="text-sm leading-[1.25] text-subtle">{caption}</span>
      </div>
    </div>
  )
}

/** The small lavender pill at the bottom of the score cards ("In Range"). */
export function SoftPill({ children }: { children: React.ReactNode }) {
  return (
    <span className="mx-auto flex h-6 items-center rounded-full bg-lavender px-3 text-xs leading-none text-foreground">
      {children}
    </span>
  )
}

/** Card title and line for the centred score cards. */
export function CentredHeading({ title, line }: { title: string; line: string }) {
  return (
    <div className="flex flex-col items-center gap-3 text-center">
      <h2 className="text-[28px] leading-[1.15] font-medium">{title}</h2>
      <p className="text-sm leading-[1.25]">{line}</p>
    </div>
  )
}

/** "Your score" and "Your streak": the centred ring card over Today. */
export function RingCardScreen({
  title,
  line,
  fraction,
  value,
  caption,
  pill,
  label,
}: {
  title: string
  line: string
  fraction: number
  value: React.ReactNode
  caption: React.ReactNode
  pill: string
  label: string
}) {
  return (
    <TodayPage bodyTop={null}>
      <TodayGlassCard top={258} height={460} className="items-center justify-between pt-8 pb-8">
        <CentredHeading title={title} line={line} />
        <BigRing fraction={fraction} value={value} caption={caption} label={label} />
        <SoftPill>{pill}</SoftPill>
      </TodayGlassCard>
    </TodayPage>
  )
}

/* -------------------------------------------------------------------------- */
/* Twin                                                                        */
/* -------------------------------------------------------------------------- */

const C = { x: 142.5, y: 140.8 }
const round = (n: number) => Math.round(n * 1000) / 1000
function at(r: number, deg: number) {
  const a = (deg * Math.PI) / 180
  return { x: round(C.x + r * Math.sin(a)), y: round(C.y - r * Math.cos(a)) }
}
function arcPath(start: number, end: number, r: number) {
  const a = at(r, start)
  const b = at(r, end)
  return `M${a.x} ${a.y} A${r} ${r} 0 0 1 ${b.x} ${b.y}`
}
const ARC_CENTRES = [-135, -90, -45, 0, 45, 90, 135]
const TICKS = Array.from({ length: 90 }, (_, i) => i * 4).filter((deg) => deg < 150 || deg > 210)

/** The Twin age clock: violet arcs, a ring of dots, faint ticks and three hands. */
export function TwinClock({ label, children }: { label: string; children?: React.ReactNode }) {
  return (
    <div
      role="img"
      aria-label={label}
      className="absolute top-[140px] left-1/2 h-[301px] w-[285px] -translate-x-1/2 text-foreground"
    >
      <svg aria-hidden width={285} height={282} viewBox="0 0 285 282" fill="none" className="absolute inset-x-0 top-0">
        {ARC_CENTRES.map((centre) => (
          <path
            key={centre}
            d={arcPath(centre - 14, centre + 14, 128)}
            stroke="var(--brand)"
            strokeWidth={20}
            strokeLinecap="round"
            className="dark:stroke-primary"
          />
        ))}
        <circle cx={C.x} cy={C.y} r={108} stroke="currentColor" strokeWidth={3.5} strokeDasharray="0 10.6" strokeLinecap="round" />
        {TICKS.map((deg) => {
          const a = at(60, deg)
          const b = at(94, deg)
          return <line key={deg} x1={a.x} y1={a.y} x2={b.x} y2={b.y} stroke="currentColor" strokeOpacity={0.16} strokeWidth={0.8} />
        })}
        <g className="text-brand dark:text-primary" stroke="currentColor" strokeLinecap="round">
          <line x1={C.x} y1={C.y} x2={12} y2={141.6} strokeWidth={4} />
          <line x1={C.x} y1={C.y} x2={139} y2={89.5} strokeWidth={8} />
          <line x1={C.x} y1={C.y} x2={232} y2={204} strokeWidth={4} strokeDasharray="8 6" />
          <circle cx={C.x} cy={C.y} r={11.4} fill="currentColor" stroke="none" />
        </g>
      </svg>
      {children}
    </div>
  )
}

const SYSTEMS = [
  { value: "heart", label: "Heart" },
  { value: "immune", label: "Immune" },
  { value: "bones", label: "Bones" },
  { value: "brain", label: "Brain" },
] as const

type SystemTab = (typeof SYSTEMS)[number]["value"]

/** The body systems as glass tabs; the row runs past its right edge. */
export function SystemTabs({ top }: { top: number }) {
  const [value, setValue] = React.useState<SystemTab>("heart")
  return (
    <div
      className="absolute left-[46px] h-10 w-[310px] overflow-hidden rounded-full border border-black/10 dark:border-white/15"
      style={{ top }}
    >
      <GlassTabs
        aria-label="Body systems"
        size="lg"
        value={value}
        onValueChange={setValue}
        options={SYSTEMS.map((s) => ({
          value: s.value,
          label: (
            <span className={cn("inline-block w-[54px] text-center font-normal", s.value === value && "text-white")}>
              {s.label}
            </span>
          ),
        }))}
        highlightClassName="bg-brand dark:bg-primary"
        className="h-10 gap-2 bg-transparent! p-0.5"
      />
    </div>
  )
}

/** The Twin home: greeting, page scrolling under the dock, the dock on Twin. */
export function TwinHomePage({ height, children }: { height: number; children: React.ReactNode }) {
  return (
    <Screen>
      <VioletBackdrop variant="fade" className="z-30" />
      <div className="absolute inset-0 overflow-y-auto [scrollbar-width:none]">
        <div className="relative" style={{ height }}>
          <Greeting name="Rohan" avatarSrc={APP_ASSETS.avatarRohan} />
          {children}
        </div>
      </div>
      <AppDock active="twin" />
    </Screen>
  )
}
