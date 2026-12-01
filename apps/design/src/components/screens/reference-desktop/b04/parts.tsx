"use client"

import * as React from "react"
import {
  ActivityIcon,
  CalendarIcon,
  FileTextIcon,
  HeartIcon,
  MicIcon,
  PlusIcon,
  ShieldIcon,
  SparklesIcon,
  UserIcon,
  UsersIcon,
  type LucideIcon,
} from "lucide-react"
import { Input } from "@ui-sdk/react/input"

import { cn } from "@workspace/ui/lib/utils"
import { AppField, AppFieldLabel } from "@workspace/ui/predict/app/app-field"
import { AppGlassBar } from "@workspace/ui/predict/app/app-glass"
import { VioletBackdrop } from "@workspace/ui/predict/app/app-page"
import { ListGroup, ListRow } from "@workspace/ui/predict/app/list-row"
import { IconTile } from "@workspace/ui/predict/app/person-avatar"
import { PredictButton } from "@workspace/ui/predict/app/predict-button"
import {
  SurfaceCard,
  SurfaceCardDescription,
  SurfaceCardEyebrow,
} from "@workspace/ui/predict/app/surface-card"

import { DesktopScreen } from "../../desktop-screen"

// Shared frame of the "Reference layouts > Desktop views" pages in this batch:
// the violet top navigation, a centred title and lead, a 1006px main column, a
// 514px side column with "Good to know", the violet fade and, on some pages,
// the floating navigation.

const navItems: { label: string; Icon: LucideIcon }[] = [
  { label: "Today", Icon: ActivityIcon },
  { label: "Body", Icon: HeartIcon },
  { label: "Reports", Icon: FileTextIcon },
  { label: "Plans", Icon: CalendarIcon },
  { label: "Family", Icon: UsersIcon },
  { label: "Care", Icon: ShieldIcon },
  { label: "You", Icon: UserIcon },
]

/** The 64px violet pill along the top: "Predict" and the seven sections. */
export function DesktopTopNav({ active = "Today" }: { active?: string }) {
  return (
    <nav
      aria-label="Main"
      className="absolute top-[43px] left-[47px] flex h-16 w-[1826px] items-center justify-between gap-6 rounded-full bg-brand px-6 py-2 text-white"
    >
      <span className="text-2xl font-medium">Predict</span>
      <span aria-hidden="true" className="w-2.5" />
      {navItems.map(({ label, Icon }) => {
        const isActive = label === active
        return (
          <button
            key={label}
            type="button"
            aria-current={isActive ? "page" : undefined}
            className={cn(
              "flex h-11 w-[140px] shrink-0 items-center justify-center gap-3 rounded-full px-3.5 text-base outline-none transition-colors focus-visible:ring-2 focus-visible:ring-white/60",
              isActive ? "bg-lavender font-medium text-brand dark:text-foreground" : "hover:bg-white/10"
            )}
          >
            <Icon className="size-5" strokeWidth={1.5} aria-hidden="true" />
            {label}
          </button>
        )
      })}
    </nav>
  )
}

export type DockKey = "today" | "body" | "log" | "people" | "ask"

const dockItems: { key: DockKey; label: string; Icon: LucideIcon }[] = [
  { key: "today", label: "Today", Icon: ActivityIcon },
  { key: "body", label: "Body", Icon: HeartIcon },
  { key: "log", label: "Quick log", Icon: PlusIcon },
  { key: "people", label: "People", Icon: UserIcon },
  { key: "ask", label: "Ask Predict", Icon: SparklesIcon },
]

/** The floating glass navigation at the bottom centre. */
export function DesktopDock({ active }: { active: DockKey }) {
  return (
    <AppGlassBar className="absolute top-[979px] left-1/2 flex h-[60px] w-[367px] -translate-x-1/2 items-center justify-center gap-1.5 rounded-[40px] px-2 py-1.5">
      {dockItems.map(({ key, label, Icon }) => (
        <button
          key={key}
          type="button"
          aria-label={label}
          aria-current={key === active ? "page" : undefined}
          className={cn(
            "relative flex h-12 w-[60px] items-center justify-center rounded-[26px] outline-none focus-visible:ring-2 focus-visible:ring-brand/40",
            key === active ? "bg-brand text-white" : "text-brand dark:text-primary"
          )}
        >
          <Icon className="size-[22px]" strokeWidth={1.5} aria-hidden="true" />
        </button>
      ))}
    </AppGlassBar>
  )
}

/** "Good to know": the lavender note in the side column. */
export function GoodToKnow({
  title = "Good to know",
  children = "Placeholder content for design review. Values are examples.",
}: {
  title?: React.ReactNode
  children?: React.ReactNode
}) {
  return (
    <SurfaceCard tone="lavender" className="w-full gap-1.5">
      <SurfaceCardEyebrow className="text-[15px]">{title}</SurfaceCardEyebrow>
      <SurfaceCardDescription>{children}</SurfaceCardDescription>
    </SurfaceCard>
  )
}

/** One desktop page: navigation, title, lead, main column and side column. */
export function DesktopRefPage({
  title,
  lead,
  dock,
  aside = <GoodToKnow />,
  children,
}: {
  title?: React.ReactNode
  lead?: React.ReactNode
  dock?: DockKey
  aside?: React.ReactNode
  children: React.ReactNode
}) {
  return (
    <DesktopScreen>
      <VioletBackdrop variant="fade" fadeHeight={289} className="z-0 mix-blend-multiply dark:mix-blend-normal" />
      <DesktopTopNav />
      <main className="absolute top-[179px] left-[47px] flex w-[1826px] flex-col gap-6 pb-6">
        {title ? (
          <h1 className="w-full text-center text-[40px] leading-[46px] font-medium text-foreground">{title}</h1>
        ) : null}
        {lead ? <p className="w-full text-center text-[17px] text-subtle">{lead}</p> : null}
        <div className="flex items-start gap-7">
          <div className="flex w-[1006px] shrink-0 flex-col gap-5">{children}</div>
          {aside ? <aside className="flex w-[514px] shrink-0 flex-col gap-4">{aside}</aside> : null}
        </div>
      </main>
      {dock ? <DesktopDock active={dock} /> : null}
    </DesktopScreen>
  )
}

export interface RefRow {
  Icon?: LucideIcon
  title: string
  meta?: string
}

/** A lavender card of rows, hairlines between: "Mum · Shared ›". */
export function RowsCard({ rows }: { rows: RefRow[] }) {
  return (
    <SurfaceCard tone="lavender" padding="none" className="w-full p-2">
      <ListGroup divided className="divide-black/10 dark:divide-white/10">
        {rows.map(({ Icon, title, meta }) => (
          <ListRow
            key={title}
            title={title}
            meta={meta}
            leading={
              Icon ? (
                <IconTile>
                  <Icon strokeWidth={1.5} aria-hidden="true" />
                </IconTile>
              ) : undefined
            }
          />
        ))}
      </ListGroup>
    </SurfaceCard>
  )
}

/** A tappable lavender card with a title and one line: "How is my recovery?". */
export function TitleCard({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <SurfaceCard tone="lavender" className="w-full gap-1 px-[18px] py-5">
      <p className="text-[17px] font-medium text-foreground">{title}</p>
      <p className="text-sm leading-5 text-subtle">{children}</p>
    </SurfaceCard>
  )
}

/** A labelled field: the 13px label over a 52px rounded input. */
export function RefField({
  label,
  placeholder,
  defaultValue,
}: {
  label: string
  placeholder?: string
  defaultValue?: string
}) {
  return (
    <AppField className="gap-2">
      <AppFieldLabel className="ps-0 text-[13px] font-normal text-subtle">{label}</AppFieldLabel>
      <Input
        placeholder={placeholder}
        defaultValue={defaultValue}
        className="h-[52px] w-full rounded-[20px] border border-black/10 bg-[#f5f3f8] px-4 text-base text-foreground outline-none placeholder:text-subtle focus-visible:border-brand focus-visible:ring-2 focus-visible:ring-brand/20 dark:border-white/15 dark:bg-white/5"
      />
    </AppField>
  )
}

/** The main action under a column: a violet glass pill. */
export function RefAction({ children }: { children: React.ReactNode }) {
  return (
    <PredictButton variant="primary" size="lg" className="self-start text-base">
      {children}
    </PredictButton>
  )
}

/** A chat line spanning the column: the person in violet, Predict in lavender. */
export function ChatLine({ from, children }: { from: "user" | "ai"; children: React.ReactNode }) {
  return (
    <p
      className={cn(
        "flex h-12 w-full items-center rounded-[20px] px-3.5 text-sm",
        from === "user" ? "bg-brand text-white" : "bg-lavender text-foreground"
      )}
    >
      {children}
    </p>
  )
}

/** The type-or-speak box under a chat. */
export function ChatInput({ placeholder }: { placeholder: string }) {
  return (
    <div className="relative w-full">
      <Input
        aria-label={placeholder}
        placeholder={placeholder}
        className="h-[50px] w-full rounded-full border border-black/10 bg-[#f5f3f8] ps-4 pe-14 text-sm text-foreground outline-none placeholder:text-subtle focus-visible:border-brand focus-visible:ring-2 focus-visible:ring-brand/20 dark:border-white/15 dark:bg-white/5"
      />
      <button
        type="button"
        aria-label="Speak"
        className="absolute end-3 top-1/2 flex size-9 -translate-y-1/2 items-center justify-center rounded-full text-brand outline-none hover:bg-lavender focus-visible:ring-2 focus-visible:ring-brand/40 dark:text-primary"
      >
        <MicIcon className="size-5" strokeWidth={1.5} aria-hidden="true" />
      </button>
    </div>
  )
}
