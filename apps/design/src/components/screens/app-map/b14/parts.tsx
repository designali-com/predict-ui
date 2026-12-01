"use client"

import * as React from "react"
import { Shield } from "lucide-react"

import { AppGlassBar, AppGlassCircle } from "@workspace/ui/predict/app/app-glass"
import { GridIcon, PredictMark, TodayIcon, TwinIcon } from "@workspace/ui/predict/app/icons"
import { GlassCard } from "@workspace/ui/components/liquid-glass/glass-card"
import { GlassLayer } from "@workspace/ui/components/liquid-glass/glass-layer"
import {
  BackButton,
  BodyHero,
  Greeting,
  PersonAvatar,
  PredictButton,
  SurfaceCard,
  VioletBackdrop,
  AppDock,
} from "@workspace/ui/predict/app"
import { cn } from "@workspace/ui/lib/utils"

import { APP_ASSETS } from "../../assets"
import { Screen } from "../../screen"
import { StatusChip } from "../b05/parts"
import { WeekRing } from "../b12/parts"
import { BackHeader, CardHead, TwinCard } from "../b01/parts"

export { GoodToKnow, LavenderCard, MeasureList } from "../b01/parts"
export { WhitePage } from "../b11/parts"
export { ReadingPage } from "../b10/parts"
export { Dimmed, RowsCard } from "../b12/parts"

// Shared parts of app map batch 14: the Recovery mode screen (the week on the
// ring, back button and photo, the shield state and its sheet), the menu-open
// home pages (greeting or back header over the violet band, the dock with the
// menu pressed), and the doctor's white pages: status rows, info cards and the
// three-column table.

/** The photos of this batch. */
export const PEOPLE = {
  man: "/app/app-map/b14/avatar-man.png",
  woman: "/app/app-map/b14/avatar-woman.png",
  sureshLarge: "/app/app-map/b14/avatar-suresh-large.png",
} as const

/* -------------------------------------------------------------------------- */
/* Glass and the dock                                                          */
/* -------------------------------------------------------------------------- */

/** A panel of clear glass, lavender at 20% with the violet inner glow, placed absolutely. */
export function GlassPanel({ className, ...props }: React.ComponentProps<typeof GlassCard>) {
  return (
    <GlassCard
      tint={0.55}
      className={cn(
        "absolute z-20 flex flex-col rounded-[40px] bg-lavender/20 shadow-[inset_0_0_30px_rgb(66_0_128/0.2)]",
        className
      )}
      {...props}
    />
  )
}

/**
 * The dock with the everything menu open: the menu circle pressed in violet,
 * `tab` (Today or Twin) in lavender, Ask PREDICT at the end.
 */
export function MenuDock({ tab = "today" }: { tab?: "today" | "twin" }) {
  const tabs = [
    { value: "today", label: "Today", Icon: TodayIcon },
    { value: "twin", label: "Twin", Icon: TwinIcon },
  ] as const
  return (
    <nav
      aria-label="Main"
      className="absolute bottom-5 left-1/2 z-40 flex h-[60px] w-[311px] -translate-x-1/2 items-center justify-between"
    >
      <AppGlassCircle aria-label="Everything" aria-expanded className="bg-white/90 dark:bg-white/10">
        <span
          data-glass-host=""
          className="relative flex size-12 items-center justify-center rounded-full bg-brand text-white shadow-[inset_0_4px_6px_rgb(255_255_255/0.4),inset_0_-1px_8px_rgb(255_255_255/0.2)]"
        >
          <GlassLayer material="tinted" />
          <GridIcon />
        </span>
      </AppGlassCircle>

      <AppGlassBar className="flex h-[60px] w-[181px] items-center justify-center gap-[5px] bg-white/90 pr-3.5 pl-3 dark:bg-white/10">
        {tabs.map(({ value, label, Icon }) => {
          const selected = value === tab
          return (
            <button
              key={value}
              type="button"
              aria-label={label}
              aria-current={selected ? "page" : undefined}
              className={cn(
                "flex items-center justify-center gap-1 rounded-full text-foreground outline-none focus-visible:ring-2 focus-visible:ring-brand/40",
                selected ? "h-12 bg-lavender px-[18px] text-base leading-6" : "h-10 px-4"
              )}
            >
              {selected ? <span>{label}</span> : null}
              <Icon filled={selected} />
            </button>
          )
        })}
      </AppGlassBar>

      <AppGlassCircle aria-label="Ask PREDICT" className="bg-white/90 dark:bg-white/10">
        <PredictMark className="h-[20px] w-[18px] text-foreground" />
      </AppGlassCircle>
    </nav>
  )
}

/* -------------------------------------------------------------------------- */
/* Back header                                                                 */
/* -------------------------------------------------------------------------- */

/** The back button at the top left and Rohan's photo at the top right, placed as on Today. */
function BackAndPhoto() {
  return (
    <>
      <BackButton className="absolute top-[61px] left-[39px] z-20" />
      <PersonAvatar
        name="Rohan"
        src={APP_ASSETS.avatarRohan}
        size="lg"
        ring
        className="absolute top-[51px] left-[295px] z-20"
      />
    </>
  )
}

/* -------------------------------------------------------------------------- */
/* Recovery mode                                                               */
/* -------------------------------------------------------------------------- */

/** "Try Recovery mode?": the glass sheet rising from the bottom, two cards and two actions. */
function RecoverySheet() {
  const cards = [
    { title: "What changes", text: "Lighter targets and calmer reminders." },
    { title: "How long", text: "Until your next steady night." },
  ]
  return (
    <GlassPanel
      role="dialog"
      aria-modal="true"
      aria-labelledby="recovery-sheet-title"
      className="top-[372px] left-px z-50 h-[616px] w-[401px] items-center gap-[15px] px-[30px] py-5"
    >
      <span aria-hidden className="h-[7px] w-[149px] shrink-0 rounded-full bg-brand/50 dark:bg-primary/50" />
      <header className="flex w-full flex-col items-center gap-3 text-center">
        <h2 id="recovery-sheet-title" className="text-[21px] leading-6 text-foreground">
          Try Recovery mode?
        </h2>
        <p className="text-xs leading-[14px] text-foreground">Your HRV dipped two nights in a row.</p>
      </header>
      <div className="flex w-full flex-col gap-3">
        {cards.map((card) => (
          <SurfaceCard key={card.title} tone="lavender" padding="none" className="w-full gap-1 rounded-[32px] p-7">
            <h3 className="text-[17px] leading-none font-medium text-foreground">{card.title}</h3>
            <p className="text-sm leading-5 text-subtle">{card.text}</p>
          </SurfaceCard>
        ))}
      </div>
      <div className="flex w-[321px] flex-col gap-3">
        <PredictButton block>Turn on</PredictButton>
        <PredictButton block variant="accent" className="text-sm leading-5">
          Not now
        </PredictButton>
      </div>
    </GlassPanel>
  )
}

/**
 * Recovery mode is on: the week on the ring, the back header, the lavender
 * shield, "We have lightened today's targets." and Back to Today. `sheet` lays
 * the "Try Recovery mode?" sheet over it.
 */
export function RecoveryScreen({ sheet = false }: { sheet?: boolean }) {
  return (
    <Screen>
      <VioletBackdrop />
      <BodyHero dial={<WeekRing />} notch={false} />
      <BackAndPhoto />
      <div className="absolute top-[283px] left-0 z-10 flex w-[402px] flex-col items-center gap-4 px-2.5">
        <div className="flex w-full flex-col items-center gap-3.5 text-center">
          <span
            aria-hidden
            className="flex size-[120px] items-center justify-center rounded-full bg-lavender text-brand dark:bg-white/10 dark:text-primary"
          >
            <Shield className="size-[52px]" fill="currentColor" strokeWidth={1.5} />
          </span>
          <h1 className="text-[28px] leading-[34px] font-medium text-foreground">Recovery mode is on</h1>
          <p className="text-base leading-[22px] text-subtle">We have lightened today&apos;s targets.</p>
        </div>
        <PredictButton className="w-[290px]">Back to Today</PredictButton>
      </div>
      <AppDock active="today" />
      {sheet ? <RecoverySheet /> : null}
    </Screen>
  )
}

/* -------------------------------------------------------------------------- */
/* Menu-open home pages                                                        */
/* -------------------------------------------------------------------------- */

/**
 * A home page with the everything menu open: "Good Morning, Rohan" or the back
 * header, the violet band at the bottom and the dock with the menu pressed.
 */
export function MenuPage({
  header = "greeting",
  children,
}: {
  header?: "greeting" | "back"
  children: React.ReactNode
}) {
  return (
    <Screen>
      <VioletBackdrop variant="fade" />
      {header === "greeting" ? (
        <Greeting name="Rohan" avatarSrc={APP_ASSETS.avatarRohan} />
      ) : (
        <BackAndPhoto />
      )}
      {children}
      <MenuDock />
    </Screen>
  )
}

/* -------------------------------------------------------------------------- */
/* Doctor's white pages                                                        */
/* -------------------------------------------------------------------------- */

/** A row of a lavender rows card: name, its value and a status chip ("Steady", "Short last night"). */
export function StatusRow({
  name,
  value,
  status,
  tone = "success",
}: {
  name: string
  value: string
  status: string
  tone?: "success" | "warning"
}) {
  return (
    <div className="flex w-full items-center gap-2.5 px-3 py-3.5">
      <span className="min-w-0 flex-1 text-base leading-none font-medium text-foreground">{name}</span>
      <span className="text-[15px] leading-none whitespace-nowrap text-subtle tabular-nums">{value}</span>
      <StatusChip tone={tone}>{status}</StatusChip>
    </div>
  )
}

/** A lavender card with a 17px title and a grey line ("Protein", "82 of 110 g"). */
export function InfoCard({ title, text }: { title: string; text: string }) {
  return (
    <SurfaceCard tone="lavender" radius="lg" padding="none" className="w-full gap-1 p-[18px]">
      <h2 className="text-[17px] leading-none font-medium text-foreground">{title}</h2>
      <p className="text-sm leading-5 text-subtle">{text}</p>
    </SurfaceCard>
  )
}

/** A lavender card holding a three-column table: small grey heads, then the rows. */
export function TableCard({
  label,
  columns,
  rows,
}: {
  label: string
  columns: [string, string, string]
  rows: [string, string, string][]
}) {
  return (
    <SurfaceCard tone="lavender" radius="lg" padding="none" className="w-full p-2">
      <table aria-label={label} className="w-full table-fixed border-collapse text-start">
        <thead>
          <tr className="border-b border-[#dadada] dark:border-white/10">
            {columns.map((column) => (
              <th key={column} scope="col" className="px-3 py-2.5 text-start text-xs leading-none font-normal text-subtle first:ps-3">
                {column}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map(([first, second, third], index) => (
            <tr key={index} className={cn(index > 0 && "border-t border-[#dadada] dark:border-white/10")}>
              <th scope="row" className="px-3 py-3.5 text-start text-[15px] leading-none font-medium text-foreground">
                {first}
              </th>
              <td className="px-1.5 py-3.5 text-[15px] leading-none text-subtle">{second}</td>
              <td className="px-3 py-3.5 text-[15px] leading-none text-subtle">{third}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </SurfaceCard>
  )
}

/* -------------------------------------------------------------------------- */
/* Family                                                                      */
/* -------------------------------------------------------------------------- */

/** A Family page on Twin: the back header, glass cards from y = 151, the dock with the menu open and Twin lavender. */
export function FamilyPage({ children }: { children: React.ReactNode }) {
  return (
    <Screen>
      <div className="absolute inset-0 overflow-y-auto [scrollbar-width:none]">
        <BackHeader />
        <div className="flex flex-col items-center gap-[18px] pt-10 pb-[130px]">{children}</div>
      </div>
      <VioletBackdrop variant="fade" className="z-30" />
      <MenuDock tab="twin" />
    </Screen>
  )
}

/** A Family glass card: the 21px title and its 12px line, then the content. */
export function FamilyCard({
  title,
  detail,
  className,
  children,
}: {
  title: React.ReactNode
  detail: React.ReactNode
  className?: string
  children: React.ReactNode
}) {
  return (
    <TwinCard className={cn("gap-5 px-[23px]", className)}>
      <CardHead title={title} detail={detail} />
      {children}
    </TwinCard>
  )
}
