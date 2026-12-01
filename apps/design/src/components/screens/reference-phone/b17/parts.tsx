import * as React from "react"

import {
  AppSheet,
  AppSheetDescription,
  AppSheetTitle,
  PredictButton,
  StatusBar,
} from "@workspace/ui/predict/app"

import { Screen } from "../../screen"
import { GoodToKnow, LavenderCard } from "../../app-map/b01/parts"
import { Hairline, StatusChip } from "../../app-map/b05/parts"

// Shared parts of reference phone batch 17, the doctor's dashboard and the
// doctor's view of a patient's wearable data. They are the app map's white
// pages, so the page, "Good to know", the measure list (rows with an icon
// tile, a grey value and a chevron), the metric card, stat tiles, summary
// cards and tinted fields are imported read-only from app-map b01, b04, b05.
// Built here: the status rows card, the three-column table card, the primary
// action and the bottom sheet over a dimmed page at a given height.

export { GoodToKnow, LavenderCard, MeasureList } from "../../app-map/b01/parts"
export { MetricCard, StatTiles, SummaryCard, WhitePage } from "../../app-map/b05/parts"
export { TintField } from "../../app-map/b04/parts"

export const PLACEHOLDER_CONTENT = "Placeholder content for design review. Values are examples."

/** "Good to know" with the batch's placeholder line. */
export function PlaceholderNote({ children = PLACEHOLDER_CONTENT }: { children?: React.ReactNode }) {
  return <GoodToKnow>{children}</GoodToKnow>
}

/** The full-width violet action ("Save changes", "Message patient"). */
export function PrimaryAction({ children }: { children: React.ReactNode }) {
  return (
    <PredictButton variant="primary" block>
      {children}
    </PredictButton>
  )
}

export type StatusRow = {
  title: string
  value: string
  status: string
  tone?: "success" | "warning"
}

/** A lavender card of rows: a 16px name, a grey reading and a status chip. */
export function StatusRows({ rows, label }: { rows: StatusRow[]; label?: string }) {
  return (
    <LavenderCard padding="none" className="p-2">
      <ul aria-label={label} className="flex w-full flex-col">
        {rows.map((row, index) => (
          <React.Fragment key={row.title}>
            {index > 0 ? <Hairline /> : null}
            <li className="flex w-full items-center gap-2.5 px-3 py-3.5">
              <span className="min-w-0 flex-1 text-base leading-[1.25] font-medium text-foreground">{row.title}</span>
              <span className="shrink-0 text-[15px] leading-[1.25] whitespace-nowrap text-subtle tabular-nums">
                {row.value}
              </span>
              <StatusChip tone={row.tone ?? "success"}>{row.status}</StatusChip>
            </li>
          </React.Fragment>
        ))}
      </ul>
    </LavenderCard>
  )
}

/** A lavender card holding a three-column table: 12px grey headings, 15px rows. */
export function TableCard({
  caption,
  columns,
  rows,
}: {
  caption: string
  columns: [string, string, string]
  rows: [string, string, string][]
}) {
  return (
    <LavenderCard padding="none" className="p-2">
      <table className="w-full table-fixed border-collapse text-start">
        <caption className="sr-only">{caption}</caption>
        <thead>
          <tr className="border-b border-[#dadada] dark:border-white/10">
            {columns.map((column) => (
              <th
                key={column}
                scope="col"
                className="px-1.5 py-2.5 text-start text-xs leading-none font-normal text-subtle first:ps-3 last:pe-3"
              >
                {column}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map(([first, second, third], index) => (
            <tr key={first} className={index > 0 ? "border-t border-[#dadada] dark:border-white/10" : undefined}>
              <th
                scope="row"
                className="px-1.5 py-3.5 ps-3 text-start align-middle text-[15px] leading-[1.25] font-medium text-foreground"
              >
                {first}
              </th>
              <td className="px-1.5 py-3.5 align-middle text-[15px] leading-[1.25] text-subtle">{second}</td>
              <td className="px-1.5 py-3.5 pe-3 align-middle text-[15px] leading-[1.25] text-subtle">{third}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </LavenderCard>
  )
}

/** A bottom sheet from `top` over a dimmed page of placeholder cards. */
export function DimSheetPage({
  top,
  title,
  description,
  children,
}: {
  top: number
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
        className="inset-x-0 bottom-0 gap-3.5 rounded-t-[28px] rounded-b-none px-6 py-5 shadow-none"
        style={{ top }}
      >
        <AppSheetTitle className="text-2xl leading-none font-medium">{title}</AppSheetTitle>
        <AppSheetDescription className="text-[15px] leading-[21px]">{description}</AppSheetDescription>
        {children}
      </AppSheet>
    </Screen>
  )
}
