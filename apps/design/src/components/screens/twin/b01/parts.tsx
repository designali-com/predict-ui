"use client"

import * as React from "react"
import { ArrowUpRight, ChevronRight, FileText } from "lucide-react"

import {
  AppDock,
  BackButton,
  IconTile,
  PersonAvatar,
  ReportStat,
  StatusBar,
  SurfaceCard,
  VioletBackdrop,
} from "@workspace/ui/predict/app"
import { cn } from "@workspace/ui/lib/utils"

import { APP_ASSETS } from "../../assets"

// Shared parts of the Twin batch (Figma "Proposed Twin"): the page with the
// back button, Rohan's photo and the dock; the glow cards; system rows; the
// doctor chip; the then-and-now tiles and the fixed-size progress ring.

/* ------------------------------------------------------------------------ */
/* Page                                                                     */
/* ------------------------------------------------------------------------ */

/** Back button at the start, Rohan's photo at the end (y = 51, as in Figma). */
export function TwinHeader({ back = true }: { back?: boolean }) {
  return (
    <header className="relative z-20 flex items-start justify-between pt-[51px] pr-[47px] pl-[39px]">
      {back ? <BackButton className="mt-2.5" /> : <span />}
      <PersonAvatar name="Rohan" src={APP_ASSETS.avatarRohan} size="lg" ring />
    </header>
  )
}

/**
 * A scrolling Twin page: header, then cards 16px apart from y = 151, the
 * violet fade and the dock with Twin selected.
 */
export function TwinPage({
  children,
  statusBar = false,
  dock = true,
  contentClassName,
}: {
  children: React.ReactNode
  statusBar?: boolean
  dock?: boolean
  contentClassName?: string
}) {
  return (
    <>
      {statusBar ? <StatusBar /> : null}
      <div className="absolute inset-0 overflow-y-auto [scrollbar-width:none]">
        <TwinHeader />
        <div className={cn("flex flex-col items-center gap-4 pt-10 pb-[130px]", contentClassName)}>
          {children}
        </div>
      </div>
      <VioletBackdrop variant="fade" className="z-30" />
      {dock ? <AppDock active="twin" /> : null}
    </>
  )
}

/* ------------------------------------------------------------------------ */
/* Cards                                                                    */
/* ------------------------------------------------------------------------ */

/** "Card": lavender at 20% with the violet inner glow, 346 wide, 32px corners. */
export function TwinCard({ className, ...props }: React.ComponentProps<typeof SurfaceCard>) {
  return (
    <SurfaceCard
      tone="glow"
      padding="none"
      className={cn(
        "w-[346px] shrink-0 gap-[17px] rounded-[32px] p-6 shadow-[inset_0_0_30px_rgb(66_0_128/0.2),0_10px_30px_rgb(66_0_128/0.06)]",
        className
      )}
      {...props}
    />
  )
}

type Tone = "default" | "brand" | "subtle"

const toneClass: Record<Tone, string> = {
  default: "text-foreground",
  brand: "font-medium text-brand dark:text-primary",
  subtle: "text-subtle",
}

/** A card heading: 21px title, a 14px line under it, an optional icon at the end. */
export function CardHeader({
  title,
  detail,
  tone = "default",
  icon,
  className,
}: {
  title: React.ReactNode
  detail?: React.ReactNode
  tone?: Tone
  icon?: React.ReactNode
  className?: string
}) {
  return (
    <div className={cn("flex w-full items-start justify-between gap-3", className)}>
      <div className="flex min-w-0 flex-col gap-1.5">
        <h2 className="text-[21px] leading-6 text-foreground">{title}</h2>
        {detail ? <p className={cn("text-sm leading-[1.25]", toneClass[tone])}>{detail}</p> : null}
      </div>
      {icon}
    </div>
  )
}

/** The ↗ that opens a card's own page. */
export function OpenButton({ label }: { label: string }) {
  return (
    <button
      type="button"
      aria-label={label}
      className="-m-2 flex size-10 shrink-0 items-center justify-center rounded-full text-foreground outline-none hover:bg-lavender/50 focus-visible:ring-2 focus-visible:ring-brand/40"
    >
      <ArrowUpRight className="size-6" strokeWidth={1.5} />
    </button>
  )
}

/** One body system: 21px name, how it reads, a chevron. The whole row is a button. */
export function SystemLine({
  name,
  detail,
  tone = "default",
}: {
  name: string
  detail: string
  tone?: Tone
}) {
  return (
    <button
      type="button"
      className="-mx-2 flex w-[calc(100%+16px)] items-start justify-between gap-3 rounded-[16px] px-2 py-1 text-start outline-none hover:bg-lavender/40 focus-visible:ring-2 focus-visible:ring-brand/40"
    >
      <span className="flex min-w-0 flex-col gap-1.5">
        <span className="text-[21px] leading-6 text-foreground">{name}</span>
        <span className={cn("text-sm leading-[1.25]", toneClass[tone])}>{detail}</span>
      </span>
      <ChevronRight className="size-6 shrink-0 text-foreground" strokeWidth={1.5} />
    </button>
  )
}

/** The large title at the top of a report or marker card (30px medium). */
export function CardTitle({ className, ...props }: React.ComponentProps<"h1">) {
  return <h1 className={cn("text-[30px] leading-9 font-medium text-foreground", className)} {...props} />
}

/** A card with a violet heading and a short paragraph ("What moves it", "Next step"). */
export function NoteCard({
  title,
  text,
  children,
  className,
}: {
  title: string
  text: React.ReactNode
  children?: React.ReactNode
  className?: string
}) {
  return (
    <TwinCard className={className}>
      <h2 className="text-[15px] leading-[1.2] font-medium text-brand dark:text-primary">{title}</h2>
      <p className="text-sm leading-5 text-foreground">{text}</p>
      {children}
    </TwinCard>
  )
}

/** "M  Dr. Mehta, Physician / Mehta Health, Reg. no. 000000". */
export function DoctorChip() {
  return (
    <div className="flex w-full items-center gap-3">
      <IconTile tone="white">M</IconTile>
      <div className="flex min-w-0 flex-1 flex-col gap-0.5 leading-[1.25]">
        <p className="text-base font-medium text-foreground">Dr. Mehta, Physician</p>
        <p className="text-[13px] text-subtle">Mehta Health, Reg. no. 000000</p>
      </div>
    </div>
  )
}

/* ------------------------------------------------------------------------ */
/* Compare                                                                  */
/* ------------------------------------------------------------------------ */

type TestReading = { label: string; value: string; note: string }

/** "Vitamin D / Same lab, same method, same unit", then and now, and the change. */
export function ThenNowCard({
  then,
  now,
  change,
  bordered = false,
}: {
  then: TestReading
  now: TestReading
  change: string
  /** The "moved the other way" frame draws a hairline round each tile. */
  bordered?: boolean
}) {
  return (
    <TwinCard>
      <CardTitle>Vitamin D</CardTitle>
      <p className="text-[15px] leading-[1.25] text-subtle">Same lab, same method, same unit</p>
      <div className="flex w-full gap-2.5">
        {[then, now].map((reading) => (
          <ReportStat
            key={reading.label}
            size="lg"
            label={reading.label}
            value={reading.value}
            unit="ng/mL"
            note={reading.note}
            className={cn(
              "bg-lavender [&>span:last-child]:whitespace-normal",
              bordered ? "border-border" : "border-transparent"
            )}
          />
        ))}
      </div>
      <p className="text-[17px] leading-[1.25] font-medium text-foreground">{change}</p>
    </TwinCard>
  )
}

/* ------------------------------------------------------------------------ */
/* Progress ring                                                            */
/* ------------------------------------------------------------------------ */

/** A 240px ring: lavender track, violet arc for `value` of `max`, the count inside. */
export function ProgressRing({
  value,
  max,
  label,
}: {
  value: number
  max: number
  label: string
}) {
  const size = 240
  const stroke = 24
  const r = (size - stroke) / 2
  const circumference = 2 * Math.PI * r
  const filled = (value / max) * circumference
  return (
    <div
      role="progressbar"
      aria-valuenow={value}
      aria-valuemin={0}
      aria-valuemax={max}
      aria-label={`${value} of ${max} ${label}`}
      className="relative size-[240px]"
    >
      <svg viewBox={`0 0 ${size} ${size}`} className="size-full -rotate-90" aria-hidden>
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" strokeWidth={stroke} className="stroke-lavender dark:stroke-white/15" />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={`${filled} ${circumference}`}
          className="stroke-brand dark:stroke-primary"
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="text-[58px] leading-[1.15] font-medium text-foreground tabular-nums">
          {value} of {max}
        </span>
        <span className="text-sm text-subtle">{label}</span>
      </div>
    </div>
  )
}

/* ------------------------------------------------------------------------ */
/* Scan                                                                     */
/* ------------------------------------------------------------------------ */

/** The centred hero of the scan screens: lavender disc, title, two lines. */
export function CentredHero({
  visual,
  title,
  lines,
}: {
  visual: React.ReactNode
  title: string
  lines: [string, string]
}) {
  return (
    <div className="flex w-full flex-col items-center gap-3.5 text-center">
      {visual}
      <h1 className="text-[28px] leading-[34px] font-medium text-foreground">{title}</h1>
      <p className="text-base leading-[22px] text-subtle">
        {lines[0]}
        <br />
        {lines[1]}
      </p>
    </div>
  )
}

/** "Scan your report" over the document disc (2 Scan or pick a file and its sheet). */
export function ScanHero() {
  return (
    <CentredHero
      visual={
        <span className="flex size-[120px] items-center justify-center rounded-full bg-lavender text-brand dark:text-primary">
          <FileText className="size-[52px]" strokeWidth={1.25} />
        </span>
      }
      title="Scan your report"
      lines={["Lay the page flat in good light,", "or pick a PDF, a photo or a sheet."]}
    />
  )
}
