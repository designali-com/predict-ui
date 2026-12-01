"use client"

import * as React from "react"
import { ArrowUpRightIcon, ChevronRightIcon } from "lucide-react"

import {
  AppDock,
  BackButton,
  Greeting,
  PersonAvatar,
  StatusBar,
  SurfaceCard,
  VioletBackdrop,
} from "@workspace/ui/predict/app"
import { cn } from "@workspace/ui/lib/utils"

import { APP_ASSETS } from "../../assets"
import { Screen } from "../../screen"

// Shared parts of reference phone batch 02: the Twin page (greeting or back
// button with Rohan's photo, the dock with Twin selected), the 40px glow card
// and its 21px heading with a 12px line and a trailing arrow or chevron.

/* ----------------------------------------------------------------- page --- */

/**
 * A Twin page: the violet band under the dock, a header (the greeting, or the
 * back button and Rohan's photo), content scrolling under it, and the dock.
 */
export function TwinPage({
  header = "back",
  dock = "twin",
  className,
  children,
}: {
  header?: "greeting" | "back" | "none"
  dock?: "twin" | "today" | "none"
  className?: string
  children: React.ReactNode
}) {
  return (
    <Screen>
      <VioletBackdrop variant="fade" fadeHeight={100} className="z-30" />
      <StatusBar />
      <div className="absolute inset-0 overflow-y-auto [scrollbar-width:none]">
        {header === "greeting" ? <Greeting name="Rohan" avatarSrc={APP_ASSETS.avatarRohan} /> : null}
        {header === "back" ? (
          <header className="relative z-20 flex items-start justify-between pt-[51px] pr-[47px] pl-[39px]">
            <BackButton className="mt-2.5" />
            <PersonAvatar name="Rohan" src={APP_ASSETS.avatarRohan} size="lg" ring />
          </header>
        ) : null}
        <div className={cn("flex flex-col gap-4 px-[10.5px] pb-[120px]", className)}>{children}</div>
      </div>
      {dock !== "none" ? <AppDock active={dock} /> : null}
    </Screen>
  )
}

/* ----------------------------------------------------------------- card --- */

/** "PREDICT / Card": lavender at 20% with the violet inner glow, 40px corners, 30px padding. */
export function GlowCard({ className, ...props }: React.ComponentProps<typeof SurfaceCard>) {
  return <SurfaceCard tone="glow" padding="none" className={cn("w-full p-[30px]", className)} {...props} />
}

/** The 21px title with its 12px line, and an arrow (opens) or chevron at the end. */
export function CardHeading({
  title,
  line,
  action = "open",
  end,
  as: Tag = "h2",
}: {
  title: React.ReactNode
  line?: React.ReactNode
  action?: "open" | "chevron" | "none"
  /** Text under the action, at the end ("18 ng/mL"). */
  end?: React.ReactNode
  as?: "h2" | "h3"
}) {
  return (
    <div className="flex w-full items-start justify-between gap-3">
      <div className="flex min-w-0 flex-col gap-2">
        <Tag className="text-[21px] leading-6 font-normal text-foreground">{title}</Tag>
        {line ? <p className="text-xs leading-4 text-foreground">{line}</p> : null}
      </div>
      {action !== "none" || end ? (
        <div className="flex shrink-0 flex-col items-end justify-between gap-2 self-stretch">
          {action === "open" ? (
            <button type="button" aria-label="Open" className="text-foreground outline-none focus-visible:ring-2 focus-visible:ring-brand/40">
              <ArrowUpRightIcon className="size-6" strokeWidth={1.5} />
            </button>
          ) : null}
          {action === "chevron" ? <ChevronRightIcon className="size-6 text-foreground" strokeWidth={1.5} aria-hidden /> : null}
          {end ? <p className="text-xs leading-4 text-foreground">{end}</p> : null}
        </div>
      ) : null}
    </div>
  )
}

/** A reading with an italic unit, as at the end of a system row ("18 ng/mL"). */
export function Reading({ value, unit }: { value: React.ReactNode; unit: React.ReactNode }) {
  return (
    <>
      {value} <em className="italic">{unit}</em>
    </>
  )
}

/** A small lavender pill ("Good", "In range"). */
export function SoftChip({ className, ...props }: React.ComponentProps<"span">) {
  return (
    <span
      className={cn(
        "inline-flex h-[23px] items-center justify-center rounded-[40px] bg-lavender px-3 text-xs leading-none text-foreground",
        className
      )}
      {...props}
    />
  )
}

/* ----------------------------------------------------------------- ring --- */

/** A 240px progress ring in violet on lavender, with the value and its label inside. */
export function ScoreRing({
  value,
  max = 100,
  label,
  ariaLabel,
}: {
  value: number
  max?: number
  label: React.ReactNode
  ariaLabel: string
}) {
  const size = 240
  const stroke = 26
  const r = (size - stroke) / 2
  const c = 2 * Math.PI * r
  const shown = (Math.min(value, max) / max) * c
  return (
    <div className="relative size-[240px] shrink-0" role="img" aria-label={ariaLabel}>
      <svg viewBox={`0 0 ${size} ${size}`} className="absolute inset-0 size-full -rotate-90" aria-hidden>
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" strokeWidth={stroke} className="stroke-lavender" />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={`${shown} ${c}`}
          className="stroke-brand dark:stroke-primary"
        />
      </svg>
      <span className="absolute inset-x-0 top-[75px] text-center text-[58px] leading-none font-medium text-foreground tabular-nums">
        {value}
      </span>
      <span className="absolute inset-x-0 top-[147px] text-center text-sm leading-none text-subtle">{label}</span>
    </div>
  )
}
