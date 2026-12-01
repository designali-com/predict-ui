"use client"

import * as React from "react"
import { CalendarDaysIcon } from "lucide-react"
import { Switch, SwitchThumb } from "@ui-sdk/react/switch"
import { cn } from "@workspace/ui/lib/utils"
import {
  AppDock,
  AppInput,
  AppSheet,
  AppSheetDescription,
  AppSheetTitle,
  BackButton,
  PersonAvatar,
  PredictButton,
  PredictMark,
  StatusBar,
  SurfaceCard,
  VioletBackdrop,
} from "@workspace/ui/predict/app"

import { Screen } from "../../screen"
import { APP_ASSETS } from "../../assets"

// Shared parts of app map batch 02: the start pages (mark, 40px title, violet
// glow), the full-page states (a 120px lavender icon, a title, a line and the
// actions), the bottom sheets over a dimmed page, and the Twin pages with the
// back button, Rohan's photo and the dock.

/* --------------------------------------------------------------- start ---- */

/** The PREDICT mark centred at `top`. */
export function StartMark({ top, className }: { top: number; className?: string }) {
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

/** A start page: status bar, the violet glow from the bottom, the content on top. */
export function StartPage({ children }: { children: React.ReactNode }) {
  return (
    <Screen>
      <VioletBackdrop />
      <StatusBar />
      {children}
    </Screen>
  )
}

/** The centred 40px title and its 16px lead, each placed at its own top. */
export function StartHeading({
  title,
  lead,
  titleTop,
  leadTop,
  titleWidth = 248,
}: {
  title: React.ReactNode
  lead: React.ReactNode
  titleTop: number
  leadTop: number
  titleWidth?: number
}) {
  return (
    <>
      <h1
        className="absolute left-1/2 -translate-x-1/2 text-center text-[40px] leading-[1.1] font-normal text-foreground"
        style={{ top: titleTop, width: titleWidth }}
      >
        {title}
      </h1>
      <p
        className="absolute left-1/2 w-[313px] -translate-x-1/2 text-center text-base text-foreground"
        style={{ top: leadTop }}
      >
        {lead}
      </p>
    </>
  )
}

/** Something centred horizontally at a fixed top. */
export function At({
  top,
  className,
  children,
}: {
  top: number
  className?: string
  children: React.ReactNode
}) {
  return (
    <div className={cn("absolute left-1/2 -translate-x-1/2", className)} style={{ top }}>
      {children}
    </div>
  )
}

/** A labelled switch inside the consent card: 12px label, 48.5 × 26 switch. */
export function ChoiceSwitch({
  label,
  defaultChecked,
}: {
  label: string
  defaultChecked?: boolean
}) {
  return (
    <label className="flex min-h-7 w-full cursor-pointer items-center justify-between gap-3">
      <span className="w-[110px] text-xs leading-[14px] text-foreground">{label}</span>
      <Switch
        defaultChecked={defaultChecked}
        className="relative inline-flex h-[26px] w-[48.5px] shrink-0 items-center rounded-full border border-transparent bg-[#dedede] shadow-[inset_0_4px_6px_rgb(255_255_255/0.4),inset_0_-1px_8px_rgb(255_255_255/0.2)] outline-none transition-colors focus-visible:ring-2 focus-visible:ring-brand/40 data-checked:bg-brand dark:bg-white/20 dark:data-checked:bg-primary"
      >
        <SwitchThumb className="block size-6 rounded-full bg-white shadow-[0_1px_3px_rgb(0_0_0/0.2)] transition-[translate] duration-200 data-checked:translate-x-[22.5px] rtl:data-checked:-translate-x-[22.5px]" />
      </Switch>
    </label>
  )
}

/** The pill birth date field with its calendar icon. */
export function DateInput() {
  return (
    <div className="relative w-full">
      <AppInput placeholder="DD / MM / YYYY" inputMode="numeric" aria-label="Birth date" className="ps-5 pe-12" />
      <CalendarDaysIcon
        aria-hidden="true"
        className="pointer-events-none absolute end-5 top-1/2 size-[18px] -translate-y-1/2 text-subtle"
      />
    </div>
  )
}

/* --------------------------------------------------------------- state ---- */

/** The 120px lavender circle with a 52px violet icon. */
export function StateIcon({ children }: { children: React.ReactNode }) {
  return (
    <span
      aria-hidden="true"
      className="flex size-[120px] shrink-0 items-center justify-center rounded-full bg-lavender text-brand dark:text-primary [&_svg]:size-[52px] [&_svg]:stroke-[1.25]"
    >
      {children}
    </span>
  )
}

/** Icon, 28px title and 16px line, centred, then the actions. */
export function StateBody({
  icon,
  title,
  text,
  className,
  actionsClassName,
  children,
}: {
  icon: React.ReactNode
  title: React.ReactNode
  text: React.ReactNode
  className?: string
  actionsClassName?: string
  children: React.ReactNode
}) {
  return (
    <div className={cn("flex w-full flex-col gap-4 px-2.5 pt-12 pb-6", className)}>
      <div className="flex w-full flex-col items-center gap-3.5 pt-[74px] text-center">
        <StateIcon>{icon}</StateIcon>
        <h1 className="text-[28px] leading-[34px] font-medium text-foreground">{title}</h1>
        <p className="text-base leading-[22px] text-subtle">{text}</p>
      </div>
      <div className={cn("flex w-full flex-col gap-4", actionsClassName)}>{children}</div>
    </div>
  )
}

/** A full-page state: white page, the violet band at the bottom. */
export function StatePage(props: React.ComponentProps<typeof StateBody>) {
  return (
    <Screen>
      <VioletBackdrop variant="fade" fadeHeight={114} />
      <StatusBar />
      <StateBody {...props} />
    </Screen>
  )
}

/** The lavender second action ("Dismiss", "Remind me"). */
export function SecondaryAction({ children }: { children: React.ReactNode }) {
  return (
    <PredictButton variant="accent" block>
      {children}
    </PredictButton>
  )
}

/* --------------------------------------------------------------- sheet ---- */

/** A lavender option card in a sheet: 17px title, 14px line. */
export function SheetOption({ title, text }: { title: React.ReactNode; text: React.ReactNode }) {
  return (
    <SurfaceCard tone="lavender" padding="none" className="w-full gap-1 p-[18px]">
      <h3 className="text-[17px] leading-[1.25] font-medium text-foreground">{title}</h3>
      <p className="text-sm leading-5 text-subtle">{text}</p>
    </SurfaceCard>
  )
}

/** A bottom sheet from y = 496 over the dimmed page of placeholder cards. */
export function SheetPage({
  title,
  description,
  children,
}: {
  title: React.ReactNode
  description: React.ReactNode
  children: React.ReactNode
}) {
  return (
    <Screen className="bg-tint">
      <div aria-hidden="true" className="flex flex-col gap-3 px-6 py-[90px]">
        {Array.from({ length: 4 }, (_, index) => (
          <div key={index} className="h-[90px] w-full rounded-[20px] bg-[#dadada] dark:bg-white/10" />
        ))}
      </div>
      <StatusBar className="z-50 text-white [&>span]:text-white" />
      <AppSheet
        scrimClassName="bg-black/85"
        handleClassName="h-[5px] w-11 rounded-[3px] bg-[#dadada] dark:bg-white/25"
        className="inset-x-0 top-[496px] bottom-0 gap-3.5 rounded-t-[28px] rounded-b-none px-6 py-5 shadow-none"
      >
        <AppSheetTitle className="text-2xl leading-none font-medium">{title}</AppSheetTitle>
        <AppSheetDescription className="text-[15px] leading-[21px]">{description}</AppSheetDescription>
        {children}
      </AppSheet>
    </Screen>
  )
}

/* ---------------------------------------------------------------- twin ---- */

/** A Twin page: back button and Rohan's photo at the top, the dock at the bottom. */
export function TwinPage({ children }: { children: React.ReactNode }) {
  return (
    <Screen>
      <VioletBackdrop variant="fade" />
      <StatusBar />
      <BackButton className="absolute top-[61px] left-[39px] z-20" />
      <PersonAvatar
        name="Rohan"
        src={APP_ASSETS.avatarRohan}
        size="lg"
        className="absolute top-[51px] left-[295px] z-20"
      />
      {children}
      <AppDock active="twin" />
    </Screen>
  )
}

/** The violet ring of a score: a lavender track and the filled part, round ends. */
export function ScoreRing({
  value,
  unit,
  fraction,
  size = 240,
  stroke = 24,
}: {
  value: React.ReactNode
  unit: React.ReactNode
  /** How much of the ring is filled, 0 to 1. */
  fraction: number
  size?: number
  stroke?: number
}) {
  const radius = (size - stroke) / 2
  const length = 2 * Math.PI * radius
  return (
    <div className="relative shrink-0" style={{ width: size, height: size }}>
      <svg aria-hidden="true" width={size} height={size} viewBox={`0 0 ${size} ${size}`} className="-rotate-90">
        <circle cx={size / 2} cy={size / 2} r={radius} fill="none" strokeWidth={stroke} className="stroke-lavender" />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={`${length * fraction} ${length}`}
          className="stroke-brand dark:stroke-primary"
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 pt-1">
        <span className="text-[58px] leading-none font-medium text-foreground tabular-nums">{value}</span>
        <span className="text-sm leading-none text-subtle">{unit}</span>
      </div>
    </div>
  )
}
