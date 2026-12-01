"use client"

import * as React from "react"
import {
  AppSheet,
  AppSheetDescription,
  AppSheetTitle,
  StatusBar,
} from "@workspace/ui/predict/app"

import { Screen } from "../../screen"
import { LavenderCard } from "../b01/parts"
import { Hairline, StatusChip } from "../b05/parts"

// Shared parts of app map batch 16: the lavender card of readings (a 16px
// medium label, its grey value and a status chip, hairlines between), and the
// bottom sheet from y = 462 over the dimmed page of placeholder cards.

export { GoodToKnow, LavenderCard, MeasureList } from "../b01/parts"
export { Hairline, MetricCard, StatTiles, StatusChip, SwitchRow } from "../b05/parts"
export { CentredState, SoftAction, WhitePage } from "../b11/parts"

export type ChipRow = { label: string; value: string; status: string; warning?: boolean }

/** A lavender card of rows: label, grey value, then a green (or amber) status chip. */
export function ChipList({ rows }: { rows: ChipRow[] }) {
  return (
    <LavenderCard padding="none" className="p-2">
      <ul className="flex w-full flex-col">
        {rows.map((row, index) => (
          <React.Fragment key={row.label}>
            {index > 0 ? <Hairline /> : null}
            <li className="flex w-full items-center gap-2.5 px-3 py-3.5">
              <span className="min-w-0 flex-1 text-base leading-[1.25] font-medium text-foreground">{row.label}</span>
              <span className="shrink-0 text-[15px] leading-[1.25] whitespace-nowrap text-subtle tabular-nums">
                {row.value}
              </span>
              <StatusChip tone={row.warning ? "warning" : "success"}>{row.status}</StatusChip>
            </li>
          </React.Fragment>
        ))}
      </ul>
    </LavenderCard>
  )
}

/** A bottom sheet from y = 462 over the darkened page of grey placeholder cards. */
export function SheetScreen({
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
        scrimClassName="bg-black/90"
        handleClassName="h-[5px] w-11 rounded-[3px] bg-[#dadada] dark:bg-white/25"
        className="inset-x-0 top-[462px] bottom-0 gap-3.5 rounded-t-[28px] rounded-b-none px-6 py-5 shadow-none"
      >
        <AppSheetTitle className="text-2xl leading-none font-medium">{title}</AppSheetTitle>
        <AppSheetDescription className="text-[15px] leading-[21px]">{description}</AppSheetDescription>
        {children}
      </AppSheet>
    </Screen>
  )
}
