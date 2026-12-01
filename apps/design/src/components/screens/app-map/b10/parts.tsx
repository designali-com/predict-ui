"use client"

import * as React from "react"
import {
  ConfirmationHero,
  ConfirmationText,
  PredictButton,
  StatusBar,
  VioletBackdrop,
} from "@workspace/ui/predict/app"

import { Screen } from "../../screen"
import { GoodToKnow, LavenderCard } from "../b01/parts"
import { FlowPage, StatusChip } from "../b04/parts"

// Shared parts of app map batch 10: the centred prompt (a 120px lavender disc,
// a 28px title, its grey line, then the violet action and an optional lavender
// one), and the wearable reading page (a big number in a lavender card with its
// 14-day line, Low / Average / High tiles and "Good to know").

/** A centred prompt. `top` is the gap above the disc (60, or 200 for notifications). */
export function PromptPage({
  icon,
  title,
  text,
  top = 60,
  primary,
  secondary,
}: {
  icon: React.ReactNode
  title: React.ReactNode
  text: React.ReactNode
  top?: number
  primary: string
  secondary?: string
}) {
  return (
    <Screen>
      <VioletBackdrop variant="fade" fadeHeight={114} />
      <StatusBar />
      <div className="absolute inset-0 overflow-y-auto [scrollbar-width:none]">
        <div className="flex flex-col gap-4 px-2.5 pt-12 pb-[130px]">
          <ConfirmationHero icon={icon} title={title} style={{ paddingTop: top + 14 }}>
            <ConfirmationText>{text}</ConfirmationText>
          </ConfirmationHero>
          <PredictButton block>{primary}</PredictButton>
          {secondary ? (
            <PredictButton block variant="accent" className="text-sm leading-5">
              {secondary}
            </PredictButton>
          ) : null}
        </div>
      </div>
    </Screen>
  )
}

const XS = [8, 30.9, 53.8, 76.8, 99.7, 122.6, 145.5, 168.5, 191.4, 214.3, 237.2, 260.2, 283.1, 306]

/** The 14-day line in a 314 × 120 box over a pale band, the latest point dotted. */
function FourteenDays({ ys, label }: { ys: number[]; label: string }) {
  const points = ys.map((y, i) => [XS[i] ?? 0, y] as const)
  const last = points[points.length - 1] ?? [0, 0]
  return (
    <svg viewBox="0 0 314 120" className="h-[120px] w-full overflow-visible" role="img" aria-label={label}>
      <rect x="0" y="36" width="314" height="48" rx="10" className="fill-lavender opacity-70" />
      <polyline
        points={points.map(([x, y]) => `${x},${y}`).join(" ")}
        fill="none"
        strokeWidth="3"
        strokeLinejoin="round"
        strokeLinecap="round"
        className="stroke-brand dark:stroke-primary"
      />
      <circle cx={last[0]} cy={last[1]} r="5" className="fill-brand dark:fill-primary" />
    </svg>
  )
}

/** A wearable reading: big value and unit, the usual-range chip, the line, the three tiles. */
export function ReadingPage({
  title,
  value,
  unit,
  ys,
  low,
  average,
  high,
}: {
  title: string
  value: string
  unit: string
  /** 14 y positions (8 top … 112 bottom), oldest first. */
  ys: number[]
  low: string
  average: string
  high: string
}) {
  const tiles = [
    { label: "Low", value: low },
    { label: "Average", value: average },
    { label: "High", value: high },
  ]
  return (
    <FlowPage title={title}>
      <LavenderCard className="gap-2.5">
        <p className="flex items-end gap-2 whitespace-nowrap">
          <span className="text-[56px] leading-none font-medium text-foreground tabular-nums">{value}</span>
          <span className="text-lg leading-none text-subtle">{unit}</span>
        </p>
        <StatusChip className="w-[130px]">In your usual range</StatusChip>
        <FourteenDays ys={ys} label={`${title} over the last 14 days, ending at the latest reading.`} />
        <div className="flex w-full justify-between text-xs text-subtle">
          <span>14 days ago</span>
          <span>Latest</span>
        </div>
      </LavenderCard>
      <div className="flex w-full gap-2.5">
        {tiles.map((tile) => (
          <div
            key={tile.label}
            className="flex min-w-0 flex-1 flex-col gap-1 rounded-[18px] border border-[#dadada] bg-tint p-3.5 dark:border-white/15"
          >
            <span className="text-xs text-subtle">{tile.label}</span>
            <span className="text-base font-medium text-foreground tabular-nums">{tile.value}</span>
          </div>
        ))}
      </div>
      <GoodToKnow>Placeholder values for design review. Not clinically reviewed.</GoodToKnow>
    </FlowPage>
  )
}
