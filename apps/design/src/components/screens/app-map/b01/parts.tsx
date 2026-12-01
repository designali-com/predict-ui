"use client"

import * as React from "react"
import { ArrowUpRight, ChevronRight, Droplet } from "lucide-react"

import {
  AppDock,
  BackButton,
  Greeting,
  IconTile,
  ListGroup,
  ListRow,
  PersonAvatar,
  PredictMark,
  StatusBar,
  SurfaceCard,
  GlassSurfaceCard,
  VioletBackdrop,
} from "@workspace/ui/predict/app"
import { AppTabs, AppTabsList, AppTabsTrigger } from "@workspace/ui/predict/app/app-glass"
import { cn } from "@workspace/ui/lib/utils"

import { APP_ASSETS } from "../../assets"
import { Screen } from "../../screen"

// Shared parts of the app map, batch 1: the sign-in page with the PREDICT mark,
// the Twin page (greeting or back button, glass cards, dock), the body-system
// tabs and rows, the marker list, the Low / Average / High dots, and the plain
// "measures" page with its lavender cards.

/* ------------------------------------------------------------------------ */
/* Sign in                                                                  */
/* ------------------------------------------------------------------------ */

/** The PREDICT mark centred at `top`, 64 × 72 unless sized. */
export function CentredMark({ top, className }: { top: number; className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={cn("absolute left-1/2 -translate-x-1/2 text-brand dark:text-primary", className)}
      style={{ top }}
    >
      <PredictMark />
    </span>
  )
}

/** Status bar, the violet glow rising from the bottom and the mark at y = 82. */
export function SignInPage({ children }: { children: React.ReactNode }) {
  return (
    <Screen>
      <VioletBackdrop />
      <StatusBar />
      <CentredMark top={82} />
      {children}
    </Screen>
  )
}

/** A block placed at an absolute y, centred across the screen. */
export function At({ top, className, children }: { top: number; className?: string; children: React.ReactNode }) {
  return (
    <div className={cn("absolute inset-x-0 flex flex-col items-center", className)} style={{ top }}>
      {children}
    </div>
  )
}

/** White underlined text over the glow ("sign up", "resend otp?"). */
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

/* ------------------------------------------------------------------------ */
/* Twin page                                                                */
/* ------------------------------------------------------------------------ */

/** Back button at the start, Rohan's photo at the end (y = 51). */
export function BackHeader() {
  return (
    <header className="relative z-20 flex items-start justify-between pt-[51px] pr-[47px] pl-[39px]">
      <BackButton className="mt-2.5" />
      <PersonAvatar name="Rohan" src={APP_ASSETS.avatarRohan} size="lg" ring />
    </header>
  )
}

/**
 * A scrolling Twin page: "Good Morning, Rohan" or the back header, the content,
 * the violet fade and the dock with Twin selected.
 */
export function TwinPage({
  header = "greeting",
  contentClassName,
  children,
}: {
  header?: "greeting" | "back"
  contentClassName?: string
  children: React.ReactNode
}) {
  return (
    <Screen>
      <div className="absolute inset-0 overflow-y-auto [scrollbar-width:none]">
        {header === "greeting" ? (
          <Greeting name="Rohan" avatarSrc={APP_ASSETS.avatarRohan} />
        ) : (
          <BackHeader />
        )}
        <div className={cn("flex flex-col items-center gap-4 pb-[130px]", contentClassName)}>{children}</div>
      </div>
      <VioletBackdrop variant="fade" className="z-30" />
      <AppDock active="twin" />
    </Screen>
  )
}

/** "Card": 381px of glass with the violet inner glow and 40px corners. */
export function TwinCard({ className, ...props }: React.ComponentProps<typeof GlassSurfaceCard>) {
  return (
    <GlassSurfaceCard
      className={cn(
        "w-[381px] shrink-0 items-stretch gap-6 overflow-hidden rounded-[40px] p-[30px] shadow-[inset_0_0_30px_rgb(66_0_128/0.2)]",
        className
      )}
      {...props}
    />
  )
}

/** A card heading: 21px title, a 12px line under it, the ↗ at the end when it opens a page. */
export function CardHead({
  title,
  detail,
  open,
}: {
  title: React.ReactNode
  detail?: React.ReactNode
  /** Label of the ↗ button; leave out for no button. */
  open?: string
}) {
  return (
    <div className="flex w-full items-start justify-between gap-3">
      <div className="flex min-w-0 flex-col gap-2">
        <h2 className="text-[21px] leading-6 text-foreground">{title}</h2>
        {detail ? <p className="text-xs leading-[1.25] text-foreground">{detail}</p> : null}
      </div>
      {open ? (
        <button
          type="button"
          aria-label={open}
          className="-m-2 flex size-10 shrink-0 items-center justify-center rounded-full text-foreground outline-none hover:bg-lavender/50 focus-visible:ring-2 focus-visible:ring-brand/40"
        >
          <ArrowUpRight className="size-6" strokeWidth={1.5} />
        </button>
      ) : null}
    </div>
  )
}

/** "18 ng/mL" with the unit in italics. */
function Reading({ value, unit }: { value: string; unit: string }) {
  return (
    <span className="text-xs leading-none whitespace-nowrap text-foreground tabular-nums">
      {value} <em>{unit}</em>
    </span>
  )
}

/** One body system: 21px name, how it reads, a chevron over the latest reading. */
export function SystemRow({
  name,
  detail,
  value,
  unit,
}: {
  name: string
  detail: string
  value: string
  unit: string
}) {
  return (
    <button
      type="button"
      className="-mx-2 flex w-[calc(100%+16px)] items-start justify-between gap-3 rounded-[16px] px-2 py-1 text-start outline-none hover:bg-lavender/40 focus-visible:ring-2 focus-visible:ring-brand/40"
    >
      <span className="flex min-w-0 flex-col gap-2">
        <span className="text-[21px] leading-6 text-foreground">{name}</span>
        <span className="text-xs leading-[1.25] text-foreground">{detail}</span>
      </span>
      <span className="flex h-[42px] shrink-0 flex-col items-end justify-between">
        <ChevronRight className="size-6 text-foreground" strokeWidth={1.5} />
        <Reading value={value} unit={unit} />
      </span>
    </button>
  )
}

/** The heart render, violet, in a 40px-cornered frame. */
export function HeartPanel() {
  return (
    <div className="flex h-[317px] w-full items-center justify-center rounded-[40px] border border-brand/20 dark:border-white/15">
      <div className="relative size-[222px]">
        <img src="/app/app-map/b01/heart.png" alt="The heart" className="size-full object-cover" />
        <span aria-hidden className="absolute inset-0 bg-brand mix-blend-color" />
      </div>
    </div>
  )
}

/** "Heart and blood vessels": the heart and the two other systems under it. */
export function HeartSystemCard() {
  return (
    <TwinCard>
      <CardHead title="Heart and blood vessels" detail="2 results here are above range." open="Open heart and blood vessels" />
      <HeartPanel />
      <SystemRow name="Blood sugar" detail="1 result near the limit" value="18" unit="ng/mL" />
      <SystemRow name="Vitamins and minerals" detail="1 result below range" value="3.4" unit="mg/L" />
    </TwinCard>
  )
}

/** Glass tabs for the body systems, 311px wide; the last one runs off the edge. */
export function SystemTabs({ systems, defaultValue = "Heart" }: { systems: string[]; defaultValue?: string }) {
  const [system, setSystem] = React.useState(defaultValue)
  return (
    <AppTabs value={system} onValueChange={(next) => setSystem(next as string)} className="w-[311px] shrink-0 gap-0">
      <AppTabsList
        aria-label="Body systems"
        className="h-10 w-full justify-start gap-1 overflow-hidden rounded-full border border-[#dedede] bg-background p-[3px] dark:border-white/15"
      >
        {systems.map((name) => (
          <AppTabsTrigger key={name} value={name} className="h-[31px] flex-none px-5 text-sm font-normal">
            {name}
          </AppTabsTrigger>
        ))}
      </AppTabsList>
    </AppTabs>
  )
}

/* ------------------------------------------------------------------------ */
/* Markers                                                                  */
/* ------------------------------------------------------------------------ */

export type Marker = { name: string; reading: string }

/** Rows of markers: a droplet tile, the name, the reading and a chevron. */
export function MarkerList({ markers }: { markers: Marker[] }) {
  return (
    <ListGroup className="-mx-[10px] gap-[3px]">
      {markers.map((marker, index) => (
        <ListRow
          key={`${marker.name}-${index}`}
          leading={
            <IconTile>
              <Droplet className="fill-current" strokeWidth={1.5} />
            </IconTile>
          }
          title={marker.name}
          meta={marker.reading}
        />
      ))}
    </ListGroup>
  )
}

/* ------------------------------------------------------------------------ */
/* Low, Average, High                                                       */
/* ------------------------------------------------------------------------ */

export const LEVEL_COLORS = {
  low: "#ff7b00",
  average: "#0051ff",
  high: "#ff0000",
} as const

/** Three rings of one colour, 40px, with a label and a 21px value beside them. */
export function LevelDot({ label, value, color }: { label: string; value: string; color: string }) {
  return (
    <div className="flex w-[88px] items-start gap-2">
      <span aria-hidden className="relative size-10 shrink-0">
        <span className="absolute inset-0 rounded-full opacity-30" style={{ background: color }} />
        <span className="absolute inset-[7px] rounded-full opacity-50" style={{ background: color }} />
        <span className="absolute inset-[14px] rounded-full" style={{ background: color }} />
      </span>
      <Stat label={label} value={value} />
    </div>
  )
}

/** A 10px label over a 21px value. */
export function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex h-10 w-14 flex-col justify-end gap-[3px]">
      <span className="text-[10px] leading-[1.2] text-foreground">{label}</span>
      <span className="text-[21px] leading-6 whitespace-nowrap text-foreground">{value}</span>
    </div>
  )
}

/** The short card under a chart: three stats spread across it. */
export function StatsCard({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <TwinCard className={cn("flex-row items-start justify-between", className)}>{children}</TwinCard>
  )
}

/* ------------------------------------------------------------------------ */
/* Measures page                                                            */
/* ------------------------------------------------------------------------ */

/**
 * The plain page of the measures flows: status bar, back button, a 30px title
 * and its lead, then cards 16px apart, over the violet band at the bottom.
 */
export function MeasuresPage({
  title,
  lead,
  children,
}: {
  title: React.ReactNode
  lead?: React.ReactNode
  children: React.ReactNode
}) {
  return (
    <Screen>
      <VioletBackdrop variant="fade" fadeHeight={114} />
      <StatusBar />
      <div className="absolute inset-0 overflow-y-auto [scrollbar-width:none]">
        <div className="flex flex-col items-start gap-4 px-2.5 pt-12 pb-[130px]">
          <BackButton />
          <h1 className="text-[30px] leading-9 font-medium text-foreground">{title}</h1>
          {lead ? <p className="text-[15px] leading-[21px] text-subtle">{lead}</p> : null}
          {children}
        </div>
      </div>
    </Screen>
  )
}

/** The lavender surface card of the measures pages, full width. */
export function LavenderCard({ className, ...props }: React.ComponentProps<typeof SurfaceCard>) {
  return <SurfaceCard tone="lavender" radius="lg" className={cn("w-full", className)} {...props} />
}

/** "Good to know" and its line. */
export function GoodToKnow({ children }: { children: React.ReactNode }) {
  return (
    <LavenderCard className="gap-1.5">
      <h2 className="text-[15px] leading-[1.25] font-medium text-brand dark:text-primary">Good to know</h2>
      <p className="text-sm leading-5 text-foreground">{children}</p>
    </LavenderCard>
  )
}

export type MeasureRow = { icon: React.ReactNode; title: string; meta?: string }

/** A lavender card of rows with hairlines between them. */
export function MeasureList({ rows }: { rows: MeasureRow[] }) {
  return (
    <LavenderCard padding="none" className="p-2">
      <ListGroup>
        {rows.map((row, index) => (
          <React.Fragment key={row.title}>
            {index > 0 ? <span aria-hidden className="h-px w-full bg-[#dadada] dark:bg-white/10" /> : null}
            <ListRow leading={<IconTile>{row.icon}</IconTile>} title={row.title} meta={row.meta} />
          </React.Fragment>
        ))}
      </ListGroup>
    </LavenderCard>
  )
}
