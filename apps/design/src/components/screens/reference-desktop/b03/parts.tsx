"use client"

import * as React from "react"
import { Activity, Calendar, FileText, Heart, Shield, User, Users } from "lucide-react"

import { cn } from "@workspace/ui/lib/utils"
import { AppTabs, AppTabsList, AppTabsTrigger } from "@workspace/ui/predict/app/app-glass"
import {
  NoteCard,
  PredictButton,
  StatusChip,
  SurfaceCard,
} from "@workspace/ui/predict/app"
import { DesktopScreen } from "../../desktop-screen"

// Shared chrome of the "Reference layouts > Desktop views" frames (1920 × 1080):
// the violet bar with the app's sections, the violet fade at the bottom, and the
// two page layouts (wide two-column, narrow centred column).

const NAV = [
  { value: "today", label: "Today", icon: Activity },
  { value: "body", label: "Body", icon: Heart },
  { value: "reports", label: "Reports", icon: FileText },
  { value: "plans", label: "Plans", icon: Calendar },
  { value: "family", label: "Family", icon: Users },
  { value: "care", label: "Care", icon: Shield },
  { value: "you", label: "You", icon: User },
] as const

type NavValue = (typeof NAV)[number]["value"]

/** The 64px violet top navigation, the selected section a lavender glass pill. */
export function DesktopNav({ active = "today" }: { active?: NavValue }) {
  return (
    <nav
      aria-label="Predict"
      className="absolute top-[43px] left-[47px] z-20 flex h-16 w-[1826px] items-center justify-between gap-6 rounded-full bg-brand px-6 py-2"
    >
      <span className="text-2xl leading-none font-medium text-white">Predict</span>
      <AppTabs defaultValue={active} className="flex-1">
        <AppTabsList className="flex h-11 w-full items-center justify-between gap-6 bg-transparent p-0 [&_[data-glass-highlight]]:bg-lavender [&_[data-glass-highlight]_span]:bg-lavender">
          {NAV.map(({ value, label, icon: Icon }) => (
            <AppTabsTrigger
              key={value}
              value={value}
              tone="secondary"
              className="h-11 w-[140px] flex-none gap-3 rounded-full px-3.5 py-2 text-base font-normal text-white! data-active:font-medium data-active:text-brand! dark:data-active:text-foreground!"
            >
              <Icon className="size-5" strokeWidth={1.75} />
              {label}
            </AppTabsTrigger>
          ))}
        </AppTabsList>
      </AppTabs>
    </nav>
  )
}

/** Root of a desktop reference screen: page, violet fade and top navigation. */
export function DesktopPage({
  active,
  className,
  children,
  ...props
}: React.ComponentProps<typeof DesktopScreen> & { active?: NavValue }) {
  return (
    <DesktopScreen className={className} {...props}>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-[289px] bg-linear-to-t from-brand to-transparent blur-[0.5px]"
      />
      <DesktopNav active={active} />
      {children}
    </DesktopScreen>
  )
}

/** Page title (40px) and its grey lead (17px), centred. */
export function PageHeading({ title, lead }: { title: React.ReactNode; lead?: React.ReactNode }) {
  return (
    <>
      <h1 className="w-full text-center text-[40px] leading-[46px] font-medium text-foreground">{title}</h1>
      {lead ? <p className="w-full text-center text-[17px] leading-none text-subtle">{lead}</p> : null}
    </>
  )
}

/**
 * The wide layout: heading across the page, a 1006px main column and a 514px
 * side column under it, from x = 47, y = 179.
 */
export function WideLayout({
  title,
  lead,
  side,
  children,
}: {
  title: React.ReactNode
  lead?: React.ReactNode
  side?: React.ReactNode
  children: React.ReactNode
}) {
  return (
    <main className="absolute top-[179px] left-[47px] flex w-[1826px] flex-col gap-6 pb-6">
      <PageHeading title={title} lead={lead} />
      <div className="flex w-full items-start gap-7">
        <div className="flex w-[1006px] shrink-0 flex-col items-start gap-5">{children}</div>
        {side ? <aside className="flex w-[514px] shrink-0 flex-col gap-4">{side}</aside> : null}
      </div>
    </main>
  )
}

/** The narrow layout: a 600px column centred on the page. */
export function CenteredLayout({
  top,
  title,
  lead,
  children,
  side,
}: {
  top: number
  title: React.ReactNode
  lead?: React.ReactNode
  children: React.ReactNode
  side?: React.ReactNode
}) {
  return (
    <main className="absolute left-[660px] flex w-[600px] flex-col items-center gap-6 pb-6" style={{ top }}>
      <PageHeading title={title} lead={lead} />
      <div className="flex w-full flex-col items-center gap-7">
        <div className="flex w-full flex-col items-center gap-5">{children}</div>
        {side ? <div className="flex w-full flex-col items-center gap-4">{side}</div> : null}
      </div>
    </main>
  )
}

/** Lavender "Good to know" card. */
export function GoodToKnow({
  centered = false,
  children,
}: {
  centered?: boolean
  children: React.ReactNode
}) {
  return (
    <SurfaceCard
      tone="lavender"
      padding="md"
      className={cn("w-full gap-1.5", centered && "items-center")}
    >
      <p className="text-[15px] leading-none font-medium text-brand dark:text-primary">Good to know</p>
      <p className="w-full text-sm leading-5 text-foreground">{children}</p>
    </SurfaceCard>
  )
}

/** Lavender card with a 17px title and a grey line ("Name and date"). */
export function InfoCard({ title, children }: { title: React.ReactNode; children: React.ReactNode }) {
  return (
    <NoteCard title={title} className="[&_p]:text-subtle">
      {children}
    </NoteCard>
  )
}

/** Lavender card holding a list of rows. */
export function ListCard({ className, ...props }: React.ComponentProps<typeof SurfaceCard>) {
  return <SurfaceCard tone="lavender" padding="none" className={cn("w-full p-2", className)} {...props} />
}

/** Row of pill actions: the violet one first, then an optional lavender one. */
export function Actions({
  primary,
  secondary,
  className,
}: {
  primary: React.ReactNode
  secondary?: React.ReactNode
  className?: string
}) {
  return (
    <div className={cn("flex items-start gap-3", className)}>
      <PredictButton className="px-6 font-normal">{primary}</PredictButton>
      {secondary ? (
        <PredictButton variant="accent" className="px-6 text-sm leading-5 font-normal">
          {secondary}
        </PredictButton>
      ) : null}
    </div>
  )
}

const chipTones = {
  success: "text-[#268c59] dark:text-[#5fd39a]",
  warning: "text-[#8a5200] dark:text-[#f0b860]",
} as const

/** The 28px status chip, green or amber text. */
export function ToneChip({
  tone = "success",
  className,
  ...props
}: React.ComponentProps<typeof StatusChip> & { tone?: keyof typeof chipTones }) {
  return <StatusChip className={cn(chipTones[tone], className)} {...props} />
}

/**
 * Empty-state block: a 120px lavender disc with an icon, a 28px title and a
 * line, then the actions under it on the left (as in Figma).
 */
export function NoticeBlock({
  icon,
  title,
  text,
  primary,
  secondary,
}: {
  icon: React.ReactNode
  title: React.ReactNode
  text: React.ReactNode
  primary: React.ReactNode
  secondary?: React.ReactNode
}) {
  return (
    <main className="absolute top-[179px] left-[47px] flex w-[1826px] flex-col items-start gap-5 pb-6">
      <div className="flex w-full flex-col items-center gap-3.5">
        <div aria-hidden="true" className="h-[60px] w-2.5" />
        <div className="flex size-[120px] items-center justify-center rounded-full bg-lavender text-brand dark:text-primary [&_svg]:size-[52px]">
          {icon}
        </div>
        <h1 className="w-full text-center text-[28px] leading-[34px] font-medium text-foreground">{title}</h1>
        <p className="w-full text-center text-base leading-[22px] text-subtle">{text}</p>
      </div>
      <Actions primary={primary} secondary={secondary} />
    </main>
  )
}

/** 240px progress ring: a violet arc from the top, the count in the middle. */
export function ProgressRing({
  value,
  max,
  caption,
}: {
  value: number
  max: number
  caption: React.ReactNode
}) {
  const size = 240
  const stroke = 14
  const r = (size - stroke) / 2 - 8
  const length = 2 * Math.PI * r
  return (
    <div
      role="img"
      aria-label={`${value} ${typeof caption === "string" ? caption : `of ${max}`}`}
      className="relative size-[240px] shrink-0"
    >
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} className="absolute inset-0 -rotate-90">
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          stroke="currentColor"
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={`${(value / max) * length} ${length}`}
          className="text-brand dark:text-primary"
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center gap-3">
        <span className="text-[58px] leading-none font-medium text-foreground tabular-nums">{value}</span>
        <span className="text-sm leading-none text-subtle">{caption}</span>
      </div>
    </div>
  )
}
