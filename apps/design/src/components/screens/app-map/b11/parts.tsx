"use client"

import * as React from "react"
import { ActivityIcon, HeartIcon, PlusIcon, SparkleIcon, UserIcon } from "lucide-react"

import { BackButton, PredictButton, StatusBar, VioletBackdrop } from "@workspace/ui/predict/app"
import { AppGlassBar } from "@workspace/ui/predict/app/app-glass"
import { cn } from "@workspace/ui/lib/utils"

import { Screen } from "../../screen"
import { LavenderCard } from "../b01/parts"
import { StatTiles, StatusChip, TrendLine } from "../b05/parts"

// Shared parts of app map batch 11: the five-tab dock with any tab selected,
// the centred state (120px lavender icon disc, 28px title, line, actions), the
// reserved DXA metric (dashes, the amber "Reserved" chip, a 14-day line and
// empty Low / Average / High), and the lavender chat bubble.

export { GoodToKnow, LavenderCard, MeasureList } from "../b01/parts"
export { StatusChip, WhiteField } from "../b05/parts"

/* ----------------------------------------------------------------- page --- */

/**
 * A white page: status bar, the back button when `back`, a 30px title and its
 * lead, then the content 16px apart. `dock` adds the dock with that tab selected.
 */
export function WhitePage({
  title,
  lead,
  back = true,
  dock,
  children,
}: {
  title?: React.ReactNode
  lead?: React.ReactNode
  back?: boolean
  dock?: DockTab
  children: React.ReactNode
}) {
  return (
    <Screen>
      <VioletBackdrop variant="fade" fadeHeight={114} />
      <StatusBar />
      <div className="absolute inset-0 overflow-y-auto [scrollbar-width:none]">
        <div className={cn("flex flex-col items-start gap-4 px-2.5 pt-12", dock ? "pb-[110px]" : "pb-[130px]")}>
          {back ? <BackButton /> : null}
          {title ? <h1 className="w-full text-[30px] leading-9 font-medium text-foreground">{title}</h1> : null}
          {lead ? <p className="w-full text-[15px] leading-[21px] text-subtle">{lead}</p> : null}
          {children}
        </div>
      </div>
      {dock ? <MapDock active={dock} /> : null}
    </Screen>
  )
}

/* ----------------------------------------------------------------- dock --- */

const DOCK_TABS = [
  { value: "home", label: "Home", Icon: ActivityIcon },
  { value: "body", label: "Body", Icon: HeartIcon },
  { value: "add", label: "Add", Icon: PlusIcon },
  { value: "you", label: "You", Icon: UserIcon },
  { value: "ask", label: "Ask PREDICT", Icon: SparkleIcon },
] as const

export type DockTab = (typeof DOCK_TABS)[number]["value"]

/** The white pages' dock: five 60 × 48 tabs on frosted glass, `active` in violet. */
export function MapDock({ active }: { active: DockTab }) {
  const [current, setCurrent] = React.useState<DockTab>(active)
  return (
    <nav aria-label="Main" className="absolute top-[800px] left-2.5 z-40 w-[382px]">
      <AppGlassBar className="flex h-[60px] w-full items-center justify-center gap-1.5 rounded-[40px] border border-[#dadada] bg-white/90 px-2 py-1.5 dark:border-white/15 dark:bg-white/10">
        {DOCK_TABS.map(({ value, label, Icon }) => {
          const selected = current === value
          return (
            <button
              key={value}
              type="button"
              aria-label={label}
              aria-current={selected ? "page" : undefined}
              onClick={() => setCurrent(value)}
              className={cn(
                "relative flex h-12 w-[60px] shrink-0 items-center justify-center rounded-[26px] outline-none transition-colors focus-visible:ring-2 focus-visible:ring-brand/40",
                selected
                  ? "bg-brand text-white shadow-[inset_0_4px_6px_rgb(255_255_255/0.4),inset_0_-1px_8px_rgb(255_255_255/0.2)]"
                  : "text-brand hover:bg-lavender/50 dark:text-primary"
              )}
            >
              <Icon className="size-[22px]" strokeWidth={2} />
            </button>
          )
        })}
      </AppGlassBar>
    </nav>
  )
}

/* ---------------------------------------------------------------- state --- */

/** A 120px lavender disc with a 52px violet icon, the 28px title and its line. */
export function CentredState({
  icon,
  title,
  text,
}: {
  icon: React.ReactNode
  title: React.ReactNode
  text: React.ReactNode
}) {
  return (
    <div className="flex w-full flex-col items-center gap-3.5 pt-[74px] text-center">
      <span className="flex size-[120px] items-center justify-center rounded-full bg-lavender text-brand dark:text-primary [&_svg]:size-[52px]">
        {icon}
      </span>
      <h1 className="text-[28px] leading-[34px] font-medium text-foreground">{title}</h1>
      <p className="text-base leading-[22px] text-subtle">{text}</p>
    </div>
  )
}

/** The lavender second action under a primary one ("Not urgent"). */
export function SoftAction({ children, ...props }: React.ComponentProps<typeof PredictButton>) {
  return (
    <PredictButton variant="accent" block className="text-sm leading-5" {...props}>
      {children}
    </PredictButton>
  )
}

/* ------------------------------------------------------------- reserved --- */

/** A DXA metric that has no readings yet: "--" and its unit, Reserved, the line, empty stats. */
export function ReservedMetric({
  unit,
  points,
  chartLabel,
}: {
  unit: string
  points: number[]
  chartLabel: string
}) {
  return (
    <>
      <LavenderCard className="gap-2.5">
        <p className="flex items-end gap-2 leading-none whitespace-nowrap">
          <span className="text-[56px] font-medium text-foreground" aria-label="No reading">
            --
          </span>
          <span className="pb-1.5 text-lg text-subtle">{unit}</span>
        </p>
        <StatusChip tone="warning" className="self-start">
          Reserved
        </StatusChip>
        <TrendLine points={points} label={chartLabel} />
        <div className="flex w-full justify-between text-xs leading-none text-subtle">
          <span>14 days ago</span>
          <span>Latest</span>
        </div>
      </LavenderCard>
      <StatTiles
        stats={[
          { label: "Low", value: "--" },
          { label: "Average", value: "--" },
          { label: "High", value: "--" },
        ]}
      />
    </>
  )
}

/* ----------------------------------------------------------------- chat --- */

/** A lavender message bubble, 282px wide, at the start of the thread. */
export function ChatBubble({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex w-full">
      <p className="w-[282px] rounded-[20px] bg-lavender p-3.5 text-[15px] leading-[21px] text-foreground">{children}</p>
    </div>
  )
}
