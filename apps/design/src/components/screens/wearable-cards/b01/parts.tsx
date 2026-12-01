"use client"

import * as React from "react"

import { cn } from "@workspace/ui/lib/utils"
import { BackButton, StatusBar, VioletBackdrop } from "@workspace/ui/predict/app/app-page"
import { MetricRangeTabs } from "@workspace/ui/predict/app/metric-charts"
import { PredictButton } from "@workspace/ui/predict/app/predict-button"
import { WearableStoryRow } from "@workspace/ui/predict/health/wearable-story-row"

import { Screen } from "../../screen"

// Shared parts of the "Wearable metrics · cards and elements" example pages:
// a metric's own page (status bar, back, title, the range switch, the metric
// card, the story and source rows, "What this measures" and Ask AI) over the
// faint violet fade at the bottom.

/* -------------------------------------------------------------------------- */
/* Range switch                                                                */
/* -------------------------------------------------------------------------- */

type RangeOption = { value: string; label: string }

const DAY_WEEK_MONTH: readonly RangeOption[] = [
  { value: "day", label: "Day" },
  { value: "week", label: "Week" },
  { value: "month", label: "Month" },
]

const NIGHT_WEEK_MONTH: readonly RangeOption[] = [
  { value: "night", label: "Night" },
  { value: "week", label: "Week" },
  { value: "month", label: "Month" },
]

/* -------------------------------------------------------------------------- */
/* The page                                                                    */
/* -------------------------------------------------------------------------- */

type MetricExamplePageProps = {
  /** "Resting heart rate". */
  title: React.ReactNode
  /** The range options. Day / Week / Month unless given. */
  ranges?: readonly RangeOption[]
  /** The selected range. */
  range?: string
  /** The card, the rows and the action, top to bottom. */
  children: React.ReactNode
}

/**
 * A metric's page as the examples draw it: 9:41, back, a 30px title and the
 * tinted range switch, then the cards in a 382px column 10px from each side.
 * The column scrolls inside the 874px screen.
 */
function MetricExamplePage({ title, ranges = DAY_WEEK_MONTH, range = "week", children }: MetricExamplePageProps) {
  return (
    <Screen>
      <VioletBackdrop variant="fade" fadeHeight={114} className="opacity-30" />
      <StatusBar />
      <div className="absolute inset-0 flex flex-col items-start gap-2 overflow-y-auto px-2.5 pt-12 pb-6 [scrollbar-width:none]">
        <BackButton />
        <h1 className="w-full text-[30px] leading-9 font-medium text-foreground">{title}</h1>
        <MetricRangeTabs options={ranges} defaultValue={range} className="shrink-0" />
        {children}
      </div>
    </Screen>
  )
}

/* -------------------------------------------------------------------------- */
/* Rows and the action                                                         */
/* -------------------------------------------------------------------------- */

/** A story or source row, full column width. */
function StoryRow({ className, ...props }: React.ComponentProps<typeof WearableStoryRow>) {
  return <WearableStoryRow className={cn("max-w-none shrink-0", className)} {...props} />
}

/** "What this measures", closed, opening in place. */
function ExplainRow({ children }: { children: React.ReactNode }) {
  return <WearableStoryRow kind="explain-closed" description={children} className="max-w-none shrink-0" />
}

/** The lavender "Ask AI" pill at the end of the page. */
function AskAiAction() {
  return (
    <div className="flex w-full shrink-0">
      <PredictButton variant="accent" block className="min-w-0 flex-1 text-sm leading-5">
        Ask AI
      </PredictButton>
    </div>
  )
}

/** Full-width metric card in the column. */
const cardWidth = "max-w-none shrink-0"

export {
  AskAiAction,
  DAY_WEEK_MONTH,
  ExplainRow,
  MetricExamplePage,
  NIGHT_WEEK_MONTH,
  StoryRow,
  cardWidth,
  type RangeOption,
}
