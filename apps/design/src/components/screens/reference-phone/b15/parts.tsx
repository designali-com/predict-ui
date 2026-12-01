"use client"

import * as React from "react"
import {
  AppSheet,
  AppSheetDescription,
  AppSheetTitle,
  StatusBar,
} from "@workspace/ui/predict/app"

import { Screen } from "../../screen"
import { GoodToKnow } from "../../app-map/b01/parts"
import { MetricCard, StatTiles } from "../../app-map/b05/parts"
import { WhitePage } from "../../app-map/b11/parts"

// Shared parts of reference phone batch 15 (wearable Activity, Clinic analyser
// and Shared frames). Reuses the white page, metric card, stat tiles and
// "Good to know" card of the app map batches (read-only), and adds the metric
// detail page and the bottom sheet from y = 496 over the blacked-out page.

export { GoodToKnow, MeasureList } from "../../app-map/b01/parts"
export { SummaryCard } from "../../app-map/b05/parts"
export { WhitePage } from "../../app-map/b11/parts"

const PLACEHOLDER_NOTE = "Placeholder values for design review. Not clinically reviewed."

/**
 * A wearable metric page: back button, the 30px title, the lavender card with
 * the reading, "In your usual range", the 14-day line, Low / Average / High
 * and "Good to know".
 */
export function MetricDetail({
  title,
  value,
  unit,
  points,
  low,
  average,
  high,
  status = "In your usual range",
  note = PLACEHOLDER_NOTE,
}: {
  title: string
  value: string
  unit: string
  /** Fourteen y positions in the 314 × 120 chart, oldest first. */
  points: number[]
  low: string
  average: string
  high: string
  status?: string
  note?: string
}) {
  return (
    <WhitePage title={title}>
      <MetricCard
        value={value}
        unit={unit}
        status={status}
        points={points}
        chartLabel={`${title} over the last 14 days, latest ${value} ${unit}.`}
      />
      <StatTiles
        stats={[
          { label: "Low", value: low },
          { label: "Average", value: average },
          { label: "High", value: high },
        ]}
      />
      <GoodToKnow>{note}</GoodToKnow>
    </WhitePage>
  )
}

/** A bottom sheet from y = 496 over the page of grey placeholder cards, blacked out. */
export function WearableSheet({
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
      <StatusBar className="z-50 [&>span]:text-white" />
      <AppSheet
        scrimClassName="bg-black"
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
