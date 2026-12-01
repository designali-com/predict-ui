"use client"

import * as React from "react"
import { ArrowUpRight, ChevronRight, FileText } from "lucide-react"

import { GlassCard } from "@workspace/ui/components/liquid-glass/glass-card"
import { cn } from "@workspace/ui/lib/utils"
import { AppDock } from "@workspace/ui/predict/app/app-dock"
import { BackButton, StatusBar, VioletBackdrop } from "@workspace/ui/predict/app/app-page"
import { Greeting } from "@workspace/ui/predict/app/body-hero"
import { ListGroup, ListRow } from "@workspace/ui/predict/app/list-row"
import { IconTile, PersonAvatar } from "@workspace/ui/predict/app/person-avatar"
import { PredictButton } from "@workspace/ui/predict/app/predict-button"

import { APP_ASSETS } from "../../assets"
import { Screen } from "../../screen"

// Shared parts of the "Proposed Twin" report, marker and Twin age frames: the
// page with the back button, Rohan's photo and the dock on Twin; the frosted
// glass cards and their rows; the Twin age clock of the Twin home; and the
// violet toast.

/* -------------------------------------------------------------------------- */
/* Page                                                                        */
/* -------------------------------------------------------------------------- */

/**
 * A Twin sub page: back button and photo at the top, a column of cards 16px
 * apart that scrolls under the dock, and the dock with Twin selected.
 */
export function TwinPage({
  statusBar = true,
  contentTop = 151,
  header,
  overlay,
  children,
}: {
  /** Some frames leave out "9:41". */
  statusBar?: boolean
  /** Top of the first card in Figma. */
  contentTop?: number
  /** Fixed under the top bar, above the cards (the system tabs). */
  header?: React.ReactNode
  /** Laid over the page, above the dock (a toast). */
  overlay?: React.ReactNode
  children: React.ReactNode
}) {
  return (
    <Screen>
      <VioletBackdrop variant="fade" className="z-30" />
      {statusBar ? <StatusBar /> : null}
      <div className="absolute inset-x-0 top-0 z-20 flex items-start justify-between bg-background pt-[51px] pr-[47px] pb-2 pl-[39px]">
        <BackButton className="mt-2.5" />
        <PersonAvatar name="Rohan" src={APP_ASSETS.avatarRohan} size="lg" ring />
      </div>
      {header}
      <div
        className="absolute inset-0 overflow-y-auto [scrollbar-width:none]"
        style={{ paddingTop: contentTop }}
      >
        <div className="flex flex-col items-center gap-4 pb-[130px]">{children}</div>
      </div>
      {overlay}
      <AppDock active="twin" />
    </Screen>
  )
}

/** The Twin home: greeting and photo, then the page scrolls under the dock. */
export function TwinHomePage({
  height = 874,
  overlay,
  children,
}: {
  /** Height of the scrolling page; taller than 874 when a card runs under the dock. */
  height?: number
  overlay?: React.ReactNode
  children: React.ReactNode
}) {
  return (
    <Screen>
      <VioletBackdrop variant="fade" className="z-30" />
      <div className="absolute inset-0 overflow-y-auto [scrollbar-width:none]">
        <div className="relative" style={{ height }}>
          <Greeting name="Rohan" avatarSrc={APP_ASSETS.avatarRohan} className="pr-[47px] pl-[47px]" />
          {children}
        </div>
      </div>
      {overlay}
      <AppDock active="twin" />
    </Screen>
  )
}

/* -------------------------------------------------------------------------- */
/* Cards                                                                       */
/* -------------------------------------------------------------------------- */

const innerGlow = (
  <span
    aria-hidden
    className="pointer-events-none absolute inset-0 z-10 rounded-[inherit] shadow-[inset_0_0_30px_rgb(66_0_128/0.2)] dark:shadow-[inset_0_0_30px_rgb(180_140_255/0.18)]"
  />
)

/** "Card": frosted glass over lavender at 20%, the violet inner glow, 32px corners. */
export function TwinCard({
  className,
  innerClassName,
  children,
  ...props
}: Omit<React.ComponentProps<typeof GlassCard>, "children"> & {
  innerClassName?: string
  children: React.ReactNode
}) {
  return (
    <GlassCard
      tint={0.6}
      className={cn(
        "relative w-[346px] shrink-0 overflow-hidden rounded-[32px] bg-lavender/20 p-6 text-foreground!",
        className
      )}
      {...props}
    >
      <div className={cn("relative z-20 flex flex-col items-start gap-[17px]", innerClassName)}>{children}</div>
      {innerGlow}
    </GlassCard>
  )
}

/** Title (21px) and its line under it ("Reports / 3 saved, newest first"). */
export function CardHeading({
  title,
  line,
  tone = "plain",
  action,
  as: Heading = "h2",
}: {
  title: React.ReactNode
  line?: React.ReactNode
  /** `brand` is the violet medium line that needs attention, `subtle` the grey one. */
  tone?: "plain" | "brand" | "subtle"
  action?: React.ReactNode
  as?: "h1" | "h2" | "h3"
}) {
  return (
    <div className="flex w-full items-start justify-between gap-3">
      <div className="flex min-w-0 flex-col gap-1">
        <Heading className="text-[21px] leading-[1.2] font-normal">{title}</Heading>
        {line ? (
          <p
            className={cn(
              "text-sm leading-[1.25]",
              tone === "brand" && "font-medium text-brand dark:text-primary",
              tone === "plain" && "text-foreground",
              tone === "subtle" && "text-subtle"
            )}
          >
            {line}
          </p>
        ) : null}
      </div>
      {action}
    </div>
  )
}

/** The ↗ that opens a card's own page. */
export function OpenButton({ label }: { label: string }) {
  return (
    <button
      type="button"
      aria-label={label}
      className="-m-2.5 flex size-11 shrink-0 items-center justify-center rounded-full text-foreground outline-none hover:bg-lavender/40 focus-visible:ring-2 focus-visible:ring-brand/40"
    >
      <ArrowUpRight className="size-6" strokeWidth={1.5} />
    </button>
  )
}

/**
 * A large row inside a card: "LDL / Above your lab's range" with a chevron, and
 * an optional reading under it. The whole row opens the marker or system.
 */
export function CardRow({
  title,
  line,
  attention = false,
  value,
  onClick,
}: {
  title: React.ReactNode
  line: React.ReactNode
  /** Draw the line in violet medium (outside the range). */
  attention?: boolean
  value?: React.ReactNode
  onClick?: () => void
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="-mx-2 flex w-[calc(100%+16px)] items-start justify-between gap-3 rounded-[16px] px-2 py-1 text-start outline-none transition-colors hover:bg-lavender/40 focus-visible:ring-2 focus-visible:ring-brand/40"
    >
      <span className="flex min-w-0 flex-col gap-1">
        <span className="text-[21px] leading-[1.2]">{title}</span>
        <span
          className={cn(
            "text-sm leading-[1.25]",
            attention ? "font-medium text-brand dark:text-primary" : "text-subtle"
          )}
        >
          {line}
        </span>
      </span>
      <span className="flex shrink-0 flex-col items-end justify-between gap-1 self-stretch">
        <ChevronRight aria-hidden className="size-6" strokeWidth={1.5} />
        {value ? <span className="text-sm leading-[1.25] whitespace-nowrap tabular-nums">{value}</span> : null}
      </span>
    </button>
  )
}

/** A saved report: the document tile, the lab, the date and a chevron. */
export function ReportRow({ lab, date }: { lab: React.ReactNode; date: React.ReactNode }) {
  return (
    <ListRow
      leading={
        <IconTile>
          <FileText strokeWidth={2} />
        </IconTile>
      }
      title={<span className="text-[15px]">{lab}</span>}
      meta={<span className="text-sm">{date}</span>}
    />
  )
}

const REPORTS = [
  { lab: "Apollo Diagnostics", date: "12 Nov 2026" },
  { lab: "Apollo Diagnostics", date: "Jun 2026" },
  { lab: "Apollo Diagnostics", date: "Jan 2026" },
]

/** "Reports / 3 saved, newest first" with the three reports and Add a report. */
export function ReportsCard({ spaced = false }: { spaced?: boolean }) {
  return (
    <TwinCard>
      <CardHeading title="Reports" line="3 saved, newest first" />
      <ListGroup className={cn("w-full", spaced && "gap-[11px]")}>
        {REPORTS.map((report) => (
          <ReportRow key={report.date} lab={report.lab} date={report.date} />
        ))}
      </ListGroup>
      <PredictButton block>Add a report</PredictButton>
    </TwinCard>
  )
}

/** A small violet heading and a line ("Next step", "What you logged in between"). */
export function CardLabel({ children }: { children: React.ReactNode }) {
  return <h3 className="text-[15px] leading-[1.25] font-medium text-brand dark:text-primary">{children}</h3>
}

/* -------------------------------------------------------------------------- */
/* Twin age clock                                                              */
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

/** Seven arcs around the dial, with the gap at the bottom. */
const ARC_CENTRES = [-135, -90, -45, 0, 45, 90, 135]
/** Faint ticks inside the dots, leaving the bottom open for the readout. */
const TICKS = Array.from({ length: 90 }, (_, i) => i * 4).filter((deg) => deg < 150 || deg > 210)

/**
 * The Twin age clock: violet arcs, a ring of dots, faint ticks and three hands.
 * `empty` draws it pale with no hands, before the first report. The readout
 * under the centre is `children`.
 */
export function TwinClock({
  empty = false,
  label,
  className,
  children,
}: {
  empty?: boolean
  /** Read out for screen readers. */
  label: string
  className?: string
  children?: React.ReactNode
}) {
  return (
    <div
      role="img"
      aria-label={label}
      className={cn("absolute top-[140px] left-1/2 h-[301px] w-[285px] -translate-x-1/2 text-foreground", className)}
    >
      <svg aria-hidden width={285} height={282} viewBox="0 0 285 282" fill="none" className="absolute inset-x-0 top-0">
        {ARC_CENTRES.map((centre) => (
          <path
            key={centre}
            d={arcPath(centre - 14, centre + 14, 128)}
            stroke="var(--brand)"
            strokeOpacity={empty ? 0.22 : 1}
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
        {empty ? null : (
          <g className="text-brand dark:text-primary" stroke="currentColor" strokeLinecap="round">
            <line x1={C.x} y1={C.y} x2={12} y2={141.6} strokeWidth={4} />
            <line x1={C.x} y1={C.y} x2={139} y2={89.5} strokeWidth={8} />
            <line x1={C.x} y1={C.y} x2={232} y2={204} strokeWidth={4} strokeDasharray="8 6" />
            <circle cx={C.x} cy={C.y} r={11.4} fill="currentColor" stroke="none" />
          </g>
        )}
      </svg>
      {children}
    </div>
  )
}

/* -------------------------------------------------------------------------- */
/* Toast                                                                       */
/* -------------------------------------------------------------------------- */

/** The violet glass note over the page ("Reminder set" with Undo and Change). */
export function TwinToast({
  title,
  description,
  actions,
  top,
}: {
  title: string
  description: string
  actions: string[]
  top: number
}) {
  return (
    <GlassCard
      material="tinted"
      role="status"
      aria-live="polite"
      className="absolute left-6 z-40 flex w-[354px] items-center justify-between gap-2 overflow-hidden rounded-[26px] border-[1.25px] border-white/85 bg-[rgb(51_0_102/0.6)] py-2.5 pr-3 pl-[18px] text-white shadow-[0_14px_36px_rgb(20_0_56/0.38)] backdrop-blur-xl dark:border-white/30"
      style={{ top }}
    >
      <div className="relative z-20 flex min-w-0 flex-col gap-0.5 leading-[1.25] whitespace-nowrap">
        <p className="text-base font-medium">{title}</p>
        <p className="text-sm text-white/90">{description}</p>
      </div>
      <div className="relative z-20 flex gap-2">
        {actions.map((action) => (
          <button
            type="button"
            key={action}
            className="flex h-11 items-center justify-center rounded-full px-1 text-base leading-[1.25] font-medium outline-none hover:opacity-80 focus-visible:ring-2 focus-visible:ring-white/50"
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
/* Twin home cards                                                             */
/* -------------------------------------------------------------------------- */

/** "3.6 years younger than your calendar age" and the ageing pace under the clock. */
export function AgeSummary({ top }: { top: number }) {
  return (
    <>
      <p
        className="absolute left-1/2 w-[270px] -translate-x-1/2 text-center text-xl leading-[1.2]"
        style={{ top }}
      >
        3.6 years younger than your calendar age
      </p>
      <span
        className="absolute left-1/2 flex h-8 -translate-x-1/2 items-center rounded-full bg-lavender px-3.5 text-xs leading-5 whitespace-nowrap text-foreground shadow-button-soft tabular-nums"
        style={{ top: top + 62 }}
      >
        0.87× ageing pace
      </span>
    </>
  )
}

/** "Your systems / 1 above, 1 waiting" with Heart and Vitamins, on the Twin home. */
export function YourSystemsCard({ top }: { top: number }) {
  return (
    <TwinCard className="absolute left-7 h-[350px]" style={{ top }}>
      <CardHeading
        title="Your systems"
        line="1 above, 1 waiting"
        tone="brand"
        action={<OpenButton label="Open your systems" />}
      />
      <CardRow title="Heart and blood vessels" line="1 above" />
      <CardRow title="Vitamins and minerals" line="1 waiting for a unit" />
    </TwinCard>
  )
}
