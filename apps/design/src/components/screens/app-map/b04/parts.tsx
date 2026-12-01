"use client"

import * as React from "react"
import { Switch, SwitchThumb } from "@ui-sdk/react/switch"
import { cn } from "@workspace/ui/lib/utils"
import {
  AppField,
  AppFieldLabel,
  AppInput,
  BackButton,
  StatusBar,
  SurfaceCard,
  VioletBackdrop,
} from "@workspace/ui/predict/app"

import { Screen } from "../../screen"

// Shared parts of app map batch 04: the plain white flow page (back button,
// 30px title, its lead, cards 16px apart, the violet band at the bottom), the
// tinted fields, the lavender cards of switches, the 28px status chip and the
// lavender tip cards inside the Twin cards.

/** A plain flow page. `back={false}` drops the back button (the sync step). */
export function FlowPage({
  title,
  lead,
  back = true,
  children,
}: {
  title: React.ReactNode
  lead?: React.ReactNode
  back?: boolean
  children: React.ReactNode
}) {
  return (
    <Screen>
      <VioletBackdrop variant="fade" fadeHeight={114} />
      <StatusBar />
      <div className="absolute inset-0 overflow-y-auto [scrollbar-width:none]">
        <div className="flex flex-col items-start gap-4 px-2.5 pt-12 pb-[130px]">
          {back ? <BackButton /> : null}
          <h1 className="text-[30px] leading-9 font-medium text-foreground">{title}</h1>
          {lead ? <p className="text-[15px] leading-[21px] text-subtle">{lead}</p> : null}
          {children}
        </div>
      </div>
    </Screen>
  )
}

/** A 13px label over the tinted 16px-cornered field. */
export function TintField({
  label,
  className,
  ...props
}: React.ComponentProps<typeof AppInput> & { label: string }) {
  return (
    <AppField className="gap-1.5">
      <AppFieldLabel className="ps-0 text-[13px] text-subtle">{label}</AppFieldLabel>
      <AppInput
        className={cn(
          "h-[52px] rounded-[16px] border-[#dadada] bg-tint px-4 text-base text-subtle dark:border-white/15 dark:bg-white/8",
          className
        )}
        {...props}
      />
    </AppField>
  )
}

/** The 46 × 28 switch of the choices and permissions cards. */
export function RowSwitch({ label, defaultChecked }: { label: string; defaultChecked?: boolean }) {
  return (
    <label className="flex w-full cursor-pointer items-center gap-3 px-3 py-4">
      <span className="flex-1 text-base leading-[1.25] text-foreground">{label}</span>
      <Switch
        defaultChecked={defaultChecked}
        className="relative inline-flex h-7 w-[46px] shrink-0 items-center rounded-full bg-[#dedede] p-0.5 shadow-[inset_0_4px_6px_rgb(255_255_255/0.4),inset_0_-1px_8px_rgb(255_255_255/0.2)] outline-none transition-colors focus-visible:ring-2 focus-visible:ring-brand/40 data-checked:bg-brand dark:bg-white/20 dark:data-checked:bg-primary"
      >
        <SwitchThumb className="block size-6 rounded-full bg-white shadow-[0_1px_3px_rgb(0_0_0/0.2)] transition-[translate] duration-200 data-checked:translate-x-[18px] rtl:data-checked:-translate-x-[18px]" />
      </Switch>
    </label>
  )
}

/** A lavender card of labelled switches with hairlines between them. */
export function SwitchList({ rows }: { rows: { label: string; on?: boolean }[] }) {
  return (
    <SurfaceCard tone="lavender" padding="none" className="w-full p-2">
      {rows.map((row, index) => (
        <React.Fragment key={row.label}>
          {index > 0 ? <span aria-hidden className="h-px w-full bg-[#dadada] dark:bg-white/10" /> : null}
          <RowSwitch label={row.label} defaultChecked={row.on} />
        </React.Fragment>
      ))}
    </SurfaceCard>
  )
}

/** The 28px green status label ("In your usual range", "Working"). */
export function StatusChip({ className, ...props }: React.ComponentProps<"span">) {
  return (
    <span
      className={cn(
        "inline-flex h-7 items-center justify-center rounded-full bg-lavender px-3 text-xs leading-5 text-[#268c59] shadow-[inset_0_-1px_8px_rgb(0_0_0/0.1)] dark:bg-white/10 dark:text-emerald-400",
        className
      )}
      {...props}
    />
  )
}

/** A lavender tip inside a Twin card: 17px title, 14px line, 24px corners. */
export function TipCard({ title, text }: { title: React.ReactNode; text: React.ReactNode }) {
  return (
    <SurfaceCard tone="lavender" radius="md" padding="none" className="w-full gap-1 p-[18px] shadow-none">
      <h3 className="text-[17px] leading-[1.25] font-medium text-foreground">{title}</h3>
      <p className="text-sm leading-5 text-subtle">{text}</p>
    </SurfaceCard>
  )
}
