"use client"

import * as React from "react"
import { Switch, SwitchThumb } from "@ui-sdk/react/switch"
import { cn } from "@workspace/ui/lib/utils"
import {
  AppChip,
  AppDock,
  BackButton,
  PredictButton,
  StatusBar,
  VioletBackdrop,
} from "@workspace/ui/predict/app"

import { Screen } from "../../screen"
import { GoodToKnow, LavenderCard } from "../b01/parts"

// Shared parts of app map batch 07: the plain page (status bar, optional back
// button, 30px title and lead, cards 16px apart over the violet band, and the
// dock on the main tabs), the Form ring, the small log cards, the green status
// chip and the permission switches.

export { GoodToKnow, LavenderCard, MeasureList } from "../b01/parts"

/** The plain page of these flows. `back` adds the back button, `dock` the dock. */
export function PlainPage({
  title,
  lead,
  back = false,
  dock = false,
  children,
}: {
  title: React.ReactNode
  lead?: React.ReactNode
  back?: boolean
  dock?: boolean
  children: React.ReactNode
}) {
  return (
    <Screen>
      <VioletBackdrop variant="fade" fadeHeight={114} />
      <StatusBar />
      <div className="absolute inset-0 overflow-y-auto [scrollbar-width:none]">
        <div className={cn("flex flex-col items-start gap-4 px-2.5 pt-12", dock ? "pb-[110px]" : "pb-[130px]")}>
          {back ? <BackButton /> : null}
          <h1 className="text-[30px] leading-9 font-medium text-foreground">{title}</h1>
          {lead ? <p className="text-[15px] leading-[21px] text-subtle">{lead}</p> : null}
          {children}
        </div>
      </div>
      {dock ? <AppDock /> : null}
    </Screen>
  )
}

/** The full-width violet action at the end of a page. */
export function PageAction({ children, ...props }: React.ComponentProps<typeof PredictButton>) {
  return (
    <PredictButton block className="w-full" {...props}>
      {children}
    </PredictButton>
  )
}

/** A green 28px status label ("Steady", "In your usual range"). */
export function SuccessChip({ children }: { children: React.ReactNode }) {
  return (
    <AppChip
      size="sm"
      className="px-3 font-normal text-[#268c59] shadow-[inset_0_-1px_8px_rgb(0_0_0/0.1)] dark:text-emerald-400"
    >
      {children}
    </AppChip>
  )
}

/** A lavender card with a 17px title over a 14px grey line ("Lunch", "520 kcal"). */
export function LogCard({ title, detail }: { title: string; detail: string }) {
  return (
    <LavenderCard className="gap-1 p-[18px]">
      <h2 className="text-[17px] leading-tight font-medium text-foreground">{title}</h2>
      <p className="text-sm leading-5 text-subtle">{detail}</p>
    </LavenderCard>
  )
}

/** The 240px ring of the Form score: a thick violet arc with the score in the middle. */
export function FormRing({ score, label = "Form" }: { score: number; label?: string }) {
  const size = 240
  const stroke = 18
  const r = (size - stroke) / 2 - 8
  const circumference = 2 * Math.PI * r
  const shown = (score / 100) * circumference
  return (
    <div className="relative size-[240px] shrink-0" role="img" aria-label={`${label} ${score} of 100`}>
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} className="absolute inset-0 -rotate-90" aria-hidden>
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          stroke="var(--brand)"
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={`${shown} ${circumference}`}
          className="dark:stroke-primary"
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center gap-2">
        <span className="text-[58px] leading-none font-medium text-foreground tabular-nums">{score}</span>
        <span className="text-sm leading-none text-subtle">{label}</span>
      </div>
    </div>
  )
}

/** One of the Form variant screens: the ring card, a note, and the dock. */
export function FormVariantPage({ title, variant }: { title: string; variant: string }) {
  return (
    <PlainPage title={title} lead={variant} dock>
      <LavenderCard className="items-center gap-3 p-6">
        <FormRing score={76} />
        <SuccessChip>Steady</SuccessChip>
      </LavenderCard>
      <GoodToKnow>Placeholder values for design review.</GoodToKnow>
    </PlainPage>
  )
}

/** A row with a 16px label and a 46 × 28 switch. */
export function SwitchRow({ label, defaultChecked }: { label: string; defaultChecked?: boolean }) {
  return (
    <label className="flex w-full cursor-pointer items-center gap-3 px-3 py-4">
      <span className="flex-1 text-base leading-[1.25] text-foreground">{label}</span>
      <Switch
        defaultChecked={defaultChecked}
        className="relative inline-flex h-7 w-[46px] shrink-0 items-center rounded-full border border-transparent bg-[#dedede] px-0.5 shadow-[inset_0_4px_6px_rgb(255_255_255/0.4),inset_0_-1px_8px_rgb(255_255_255/0.2)] outline-none transition-colors focus-visible:ring-2 focus-visible:ring-brand/40 data-checked:bg-brand dark:bg-white/20 dark:data-checked:bg-primary"
      >
        <SwitchThumb className="block size-[22px] rounded-full bg-white shadow-[0_1px_3px_rgb(0_0_0/0.2)] transition-[translate] duration-200 data-checked:translate-x-[18px] rtl:data-checked:-translate-x-[18px]" />
      </Switch>
    </label>
  )
}

/** A hairline between rows inside a lavender card. */
export function RowDivider() {
  return <span aria-hidden className="h-px w-full bg-[#dadada] dark:bg-white/10" />
}
