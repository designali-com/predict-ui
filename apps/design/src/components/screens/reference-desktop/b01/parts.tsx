"use client"

import * as React from "react"
import { Switch, SwitchThumb } from "@ui-sdk/react/switch"
import {
  Activity,
  Calendar,
  FileText,
  Heart,
  Plus,
  Shield,
  Sparkle,
  User,
  Users,
  type LucideIcon,
} from "lucide-react"
import { cn } from "@workspace/ui/lib/utils"
import { GlassLayer } from "@workspace/ui/components/liquid-glass/glass-layer"
import { AppGlassBar } from "@workspace/ui/predict/app/app-glass"
import { VioletBackdrop } from "@workspace/ui/predict/app/app-page"
import { AppField, AppFieldLabel, AppInput } from "@workspace/ui/predict/app/app-field"
import { ListGroup, ListRow } from "@workspace/ui/predict/app/list-row"
import { IconTile } from "@workspace/ui/predict/app/person-avatar"
import { PredictButton } from "@workspace/ui/predict/app/predict-button"
import { SurfaceCard } from "@workspace/ui/predict/app/surface-card"

import { DesktopScreen } from "../../desktop-screen"

// Shared parts of the "Reference layouts > Desktop views" frames, batch b01:
// the violet top navigation, the floating dock, the two-column page and its cards.

export const PLACEHOLDER_NOTE = "Placeholder content for design review. Values are examples."

/* ------------------------------------------------------------------ chrome */

/** The violet fade along the bottom edge, 289px tall. */
function DesktopBackdrop() {
  return <VioletBackdrop variant="fade" fadeHeight={289} />
}

/** Sign-in pages: the violet bar with the PREDICT wordmark and "Get Started". */
function WelcomeBar() {
  return (
    <header className="absolute top-[43px] left-[47px] flex h-[60px] w-[1816px] items-center justify-between rounded-full bg-brand ps-[30px] pe-1.5">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/app/reference-desktop/b01/predict-wordmark.svg" alt="PREDICT" width={142} height={22} />
      <PredictButton variant="soft" className="px-6">
        Get Started
      </PredictButton>
    </header>
  )
}

const NAV: { label: string; Icon: LucideIcon }[] = [
  { label: "Today", Icon: Activity },
  { label: "Body", Icon: Heart },
  { label: "Reports", Icon: FileText },
  { label: "Plans", Icon: Calendar },
  { label: "Family", Icon: Users },
  { label: "Care", Icon: Shield },
  { label: "You", Icon: User },
]

/** The violet top navigation: "Predict" and the seven sections, the current one in a lavender glass pill. */
function TopNav({ active = "Today" }: { active?: string }) {
  return (
    <nav
      aria-label="Main"
      className="absolute top-[43px] left-[47px] flex h-16 w-[1826px] items-center justify-between gap-6 rounded-full bg-brand px-6 py-2"
    >
      <span className="text-2xl leading-none font-medium text-white">Predict</span>
      <span aria-hidden="true" className="h-6 w-2.5" />
      {NAV.map(({ label, Icon }) =>
        label === active ? (
          <PredictButton
            key={label}
            variant="accent"
            size="md"
            aria-current="page"
            className="w-[140px] gap-3 px-3.5 text-base font-medium"
          >
            <Icon className="size-5" />
            {label}
          </PredictButton>
        ) : (
          <button
            type="button"
            key={label}
            className="flex h-11 w-[140px] items-center justify-center gap-3 rounded-full px-3.5 text-base text-white outline-none transition-colors hover:bg-white/10 focus-visible:ring-2 focus-visible:ring-white/50"
          >
            <Icon className="size-5" />
            {label}
          </button>
        )
      )}
    </nav>
  )
}

type DockItem = "today" | "body" | "add" | "you" | "ask"

const DOCK: { value: DockItem; label: string; Icon: LucideIcon }[] = [
  { value: "today", label: "Today", Icon: Activity },
  { value: "body", label: "Body", Icon: Heart },
  { value: "add", label: "Add", Icon: Plus },
  { value: "you", label: "You", Icon: User },
  { value: "ask", label: "Ask PREDICT", Icon: Sparkle },
]

/** The floating glass dock, 367 × 60, centred 41px above the bottom edge. */
function DesktopDock({ active }: { active: DockItem }) {
  return (
    <AppGlassBar className="absolute top-[979px] left-1/2 flex h-[60px] w-[367px] -translate-x-1/2 items-center justify-center gap-1.5 border border-border bg-background/90 px-2 py-1.5 dark:bg-white/10">
      {DOCK.map(({ value, label, Icon }) => {
        const selected = value === active
        return (
          <button
            type="button"
            key={value}
            aria-label={label}
            aria-current={selected ? "page" : undefined}
            data-glass-host={selected ? "" : undefined}
            className={cn(
              "relative flex h-12 w-[60px] items-center justify-center rounded-[26px] outline-none focus-visible:ring-2 focus-visible:ring-brand/40",
              selected
                ? "bg-brand text-white shadow-[inset_0_4px_6px_rgb(255_255_255/0.4),inset_0_-1px_8px_rgb(255_255_255/0.2)]"
                : "text-brand dark:text-primary"
            )}
          >
            {selected ? <GlassLayer material="tinted" /> : null}
            <Icon className="relative size-[22px]" />
          </button>
        )
      })}
    </AppGlassBar>
  )
}

/* ------------------------------------------------------------------ pages */

function PageTitle({ children }: { children: React.ReactNode }) {
  return <h1 className="w-full text-center text-[40px] leading-[46px] font-medium text-foreground">{children}</h1>
}

function PageLead({ children }: { children: React.ReactNode }) {
  return <p className="w-full text-center text-[17px] leading-none text-subtle">{children}</p>
}

/**
 * A signed-in page: top navigation, a centred title and lead, then a 1006px main
 * column and a 514px side column, 28px apart.
 */
function DesktopPage({
  title,
  lead,
  aside,
  dock,
  children,
}: {
  title: React.ReactNode
  lead?: React.ReactNode
  aside?: React.ReactNode
  dock?: DockItem
  children: React.ReactNode
}) {
  return (
    <DesktopScreen>
      <DesktopBackdrop />
      <TopNav />
      <main className="absolute top-[179px] left-[47px] flex w-[1826px] flex-col gap-6 pb-6">
        <PageTitle>{title}</PageTitle>
        {lead ? <PageLead>{lead}</PageLead> : null}
        <div className="flex w-full items-start gap-7">
          <div className="flex w-[1006px] shrink-0 flex-col gap-5">{children}</div>
          <div className="flex w-[514px] shrink-0 flex-col gap-4">{aside}</div>
        </div>
      </main>
      {dock ? <DesktopDock active={dock} /> : null}
    </DesktopScreen>
  )
}

/** A signed-in page with one 600px column centred on the screen (Start flow). */
function CenteredPage({
  title,
  lead,
  children,
}: {
  title: React.ReactNode
  lead?: React.ReactNode
  children: React.ReactNode
}) {
  return (
    <DesktopScreen>
      <DesktopBackdrop />
      <TopNav />
      <main className="absolute inset-0 flex items-center justify-center">
        <div className="flex w-[600px] flex-col items-center gap-6 pb-6">
          <PageTitle>{title}</PageTitle>
          {lead ? <PageLead>{lead}</PageLead> : null}
          {children}
        </div>
      </main>
    </DesktopScreen>
  )
}

/** The sign-in pages: the wordmark bar and a 290px column in the middle. */
function WelcomePage({ children }: { children: React.ReactNode }) {
  return (
    <DesktopScreen>
      <DesktopBackdrop />
      <WelcomeBar />
      <main className="absolute inset-0 flex items-center justify-center">{children}</main>
    </DesktopScreen>
  )
}

/* ------------------------------------------------------------------ cards */

/** "Good to know": a lavender card with a violet heading and one line. */
function GoodToKnow({
  children = PLACEHOLDER_NOTE,
  centered = false,
}: {
  children?: React.ReactNode
  centered?: boolean
}) {
  return (
    <SurfaceCard tone="lavender" className={cn("w-full gap-1.5", centered && "items-center")}>
      <p className="text-[15px] leading-none font-medium text-brand dark:text-primary">Good to know</p>
      <p className="w-full text-sm leading-5 text-foreground">{children}</p>
    </SurfaceCard>
  )
}

/** The 28px lavender status label with green text ("Steady", "2 years younger"). */
function StatusChip({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex h-7 items-center justify-center rounded-full bg-lavender px-3 text-xs leading-5 text-[#268c59] shadow-button-soft dark:text-[#6fd3a0]">
      {children}
    </span>
  )
}

/** The 240px progress ring with a big number and a caption inside. */
function ScoreRing({ value, label, progress }: { value: React.ReactNode; label: string; progress: number }) {
  const r = 106
  const length = 2 * Math.PI * r
  return (
    <div className="relative size-60 shrink-0">
      <svg aria-hidden="true" width={240} height={240} viewBox="0 0 240 240" fill="none" className="absolute inset-0 -rotate-90">
        <circle cx={120} cy={120} r={r} strokeWidth={16} stroke="var(--lavender)" />
        <circle
          cx={120}
          cy={120}
          r={r}
          strokeWidth={16}
          stroke="var(--brand)"
          strokeLinecap="round"
          strokeDasharray={`${length * progress} ${length}`}
          className="dark:stroke-primary"
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 pt-1">
        <span className="text-[58px] leading-none font-medium text-foreground tabular-nums">{value}</span>
        <span className="text-sm leading-none text-subtle">{label}</span>
      </div>
    </div>
  )
}

/** The main ring card of Today, Score, Twin and Streak. */
function RingCard({
  value,
  label,
  progress,
  status,
}: {
  value: React.ReactNode
  label: string
  progress: number
  status: React.ReactNode
}) {
  return (
    <SurfaceCard tone="lavender" padding="lg" className="w-full items-center gap-3">
      <ScoreRing value={value} label={label} progress={progress} />
      <StatusChip>{status}</StatusChip>
    </SurfaceCard>
  )
}

/** A lavender card with a title and one line under it (brief items, Start steps). */
function LineCard({ title, text }: { title: React.ReactNode; text: React.ReactNode }) {
  return (
    <SurfaceCard tone="lavender" className="w-full gap-1.5">
      <p className="text-base leading-none font-medium text-foreground">{title}</p>
      <p className="text-[13px] leading-[1.25] text-subtle">{text}</p>
    </SurfaceCard>
  )
}

/** Rows with an icon tile, a name, a grey value and a chevron, inside a lavender card. */
function RowsCard({
  rows,
}: {
  rows: { icon: React.ReactNode; title: string; meta: string }[]
}) {
  return (
    <SurfaceCard tone="lavender" padding="none" className="w-full p-2">
      <ListGroup divided>
        {rows.map((row) => (
          <ListRow
            key={row.title}
            leading={<IconTile className="bg-transparent">{row.icon}</IconTile>}
            title={row.title}
            meta={row.meta}
          />
        ))}
      </ListGroup>
    </SurfaceCard>
  )
}

/** A toggle row: label on the left, a 46 × 28 switch on the right. Off by default. */
function SwitchRow({ label, defaultChecked = false }: { label: string; defaultChecked?: boolean }) {
  return (
    <label className="flex w-full cursor-pointer items-center gap-3 px-3 py-4">
      <span className="flex-1 text-base leading-none text-foreground">{label}</span>
      <Switch
        defaultChecked={defaultChecked}
        className="group relative inline-flex h-7 w-[46px] shrink-0 items-center rounded-full bg-[#d9d5e3] p-[3px] outline-none transition-colors focus-visible:ring-2 focus-visible:ring-brand/40 data-[checked]:bg-brand dark:bg-white/20"
      >
        <SwitchThumb className="block size-[22px] rounded-full bg-white shadow-sm transition-transform data-[checked]:translate-x-[18px]" />
      </Switch>
    </label>
  )
}

/** A labelled tinted input ("Goal", "Diet"). */
function TintField({ label, defaultValue }: { label: string; defaultValue: string }) {
  return (
    <AppField className="gap-1.5">
      <AppFieldLabel className="ps-0 text-[13px] font-medium text-subtle">{label}</AppFieldLabel>
      <AppInput
        defaultValue={defaultValue}
        className="h-[52px] rounded-2xl border-border bg-tint px-4 text-base text-subtle dark:border-white/15"
      />
    </AppField>
  )
}

/** A small tinted tile with a caption and a value ("Actual 36"). */
function StatTile({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex min-w-0 flex-1 flex-col gap-1 rounded-[18px] border border-border bg-tint p-3.5">
      <span className="text-xs leading-none text-subtle">{label}</span>
      <span className="text-base leading-none font-medium text-foreground">{value}</span>
    </div>
  )
}

export {
  CenteredPage,
  DesktopDock,
  DesktopPage,
  GoodToKnow,
  LineCard,
  RingCard,
  RowsCard,
  StatTile,
  StatusChip,
  SwitchRow,
  TintField,
  TopNav,
  WelcomePage,
}
