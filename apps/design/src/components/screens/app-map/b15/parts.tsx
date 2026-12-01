"use client"

import * as React from "react"

import { ShareSwitch } from "@workspace/ui/predict/app"
import { cn } from "@workspace/ui/lib/utils"

import { CardHead, TwinCard, TwinPage } from "../b01/parts"

// Shared parts of app map batch 15: the Family pages on the Twin page (back
// button, Rohan's photo, a glass card with a 21px heading, the dock), their
// switch rows, the family challenge ring, the "All metrics" wave card, and the
// doctor's Metric / Latest / Trend table.

export { GoodToKnow, MeasureList } from "../b01/parts"
export { WhitePage, WhiteField, SoftAction, CentredState } from "../b11/parts"

/* ---------------------------------------------------------------- family --- */

/** A Family page: one or more glass cards under the back header, the dock at the bottom. */
export function FamilyPage({ children }: { children: React.ReactNode }) {
  return (
    <TwinPage header="back" contentClassName="pt-10 gap-[18px]">
      {children}
    </TwinPage>
  )
}

/** A Family glass card: the 21px title and its 12px line, then the content. */
export function FamilyCard({
  title,
  detail,
  className,
  children,
}: {
  title: React.ReactNode
  detail: React.ReactNode
  className?: string
  children: React.ReactNode
}) {
  return (
    <TwinCard className={cn("gap-5 px-[23px]", className)}>
      <CardHead title={title} detail={detail} />
      {children}
    </TwinCard>
  )
}

/** Switch rows 60px apart ("Score", "Sleep"), on the kit's ShareSwitch. */
export function ShareList({ label, rows }: { label: string; rows: { label: string; on?: boolean }[] }) {
  return (
    <div role="group" aria-label={label} className="-mx-[7px] flex flex-col">
      {rows.map((row) => (
        <ShareSwitch key={row.label} label={row.label} defaultChecked={row.on} className="h-[60px] px-3" />
      ))}
    </div>
  )
}

/* ------------------------------------------------------------- challenge --- */

/** The 240px challenge ring: a lavender track, the violet arc to `progress` (0–1), the goal inside. */
export function ChallengeRing({
  progress,
  value,
  label,
}: {
  progress: number
  value: string
  label: string
}) {
  const r = 106
  const circumference = 2 * Math.PI * r
  return (
    <div
      role="img"
      aria-label={`${value}, ${label}: ${Math.round(progress * 100)} percent done`}
      className="relative mx-auto size-[240px] shrink-0"
    >
      <svg viewBox="0 0 240 240" className="absolute inset-0 size-full -rotate-90" aria-hidden>
        <circle cx="120" cy="120" r={r} fill="none" strokeWidth="24" className="stroke-lavender dark:stroke-white/10" />
        <circle
          cx="120"
          cy="120"
          r={r}
          fill="none"
          strokeWidth="24"
          strokeLinecap="round"
          strokeDasharray={`${progress * circumference} ${circumference}`}
          className="stroke-brand dark:stroke-primary"
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center gap-[18px] pt-1">
        <span className="text-[58px] leading-none font-medium text-foreground tabular-nums">{value}</span>
        <span className="text-sm leading-none text-subtle">{label}</span>
      </div>
    </div>
  )
}

/* ----------------------------------------------------------- all metrics --- */

const WAVE =
  "M1 66.1C4.9 61.7 8.8 57.3 12.7 57.4C16.6 57.6 20.5 62.4 24.4 63.4C28.2 64.3 32.1 61.4 36 61C39.9 60.7 43.8 62.8 47.7 65.5C51.6 68.1 55.5 71.1 59.4 69.4C63.3 67.8 67.2 61.5 71.1 59.2C75 57 78.9 58.7 82.7 58.7C86.6 58.8 90.5 57.2 94.4 54C98.3 50.8 102.2 46 106.1 46.2C110 46.3 113.9 51.4 117.8 53C121.7 54.7 125.6 52.9 129.5 52C133.3 51 137.2 50.8 141.1 52.9C145 55 148.9 59.3 152.8 58.2C156.7 57.1 160.6 50.6 164.5 46.7C168.4 42.8 172.3 41.6 176.2 41.2C180.1 40.7 184 40.9 187.8 38.8C191.7 36.7 195.6 32.1 199.5 33.1C203.4 34.1 207.3 40.6 211.2 44.5C215.1 48.3 219 49.7 222.9 48.5C226.8 47.3 230.7 43.5 234.6 42.5C238.4 41.6 242.3 43.3 246.2 40.6C250.1 37.9 254 10.7 257.9 6.2C261.8 1.7 265.7 -0.2 269.6 1.7C273.5 3.7 277.4 29.4 281.3 31.2C285.2 33 289.1 30.9 292.9 31.9C296.8 32.9 300.7 37.1 304.6 38.2C308.5 39.3 312.4 37.4 316.3 35.4"

/** "All metrics": a day's wave over dashed guides with a "Sleep Score" pill, the title and its line. */
export function AllMetricsCard() {
  return (
    <TwinCard className="items-center gap-3 px-[23px] text-center">
      <div className="relative h-[106px] w-[347px] shrink-0">
        <svg
          viewBox="0 0 347 106"
          className="absolute inset-0 size-full overflow-visible"
          role="img"
          aria-label="Today's readings from every connected source, with a peak at the sleep score."
        >
          <defs>
            <linearGradient id="b15-wave" x1="0" x2="1" y1="0" y2="0">
              <stop offset="0" stopColor="currentColor" stopOpacity="0" />
              <stop offset="0.15" stopColor="currentColor" />
              <stop offset="0.85" stopColor="currentColor" />
              <stop offset="1" stopColor="currentColor" stopOpacity="0" />
            </linearGradient>
          </defs>
          {[56, 76, 97].map((y) => (
            <line
              key={y}
              x1="12"
              x2="327"
              y1={y}
              y2={y}
              strokeDasharray="4 4"
              className="stroke-[#e3e3e3] dark:stroke-white/15"
            />
          ))}
          <path
            d={WAVE}
            transform="translate(14 11)"
            fill="none"
            strokeWidth="2"
            strokeLinecap="round"
            stroke="url(#b15-wave)"
            className="text-brand dark:text-primary"
          />
        </svg>
        <span className="absolute top-[calc(50%+3px)] right-[11%] left-[60%] flex -translate-y-1/2 items-center justify-center gap-1.5 rounded-full bg-lavender/50 py-1.5 text-xs leading-5 text-foreground shadow-[inset_0_-1px_8px_rgb(0_0_0/0.1)] backdrop-blur-sm dark:bg-white/10">
          <span aria-hidden className="size-1.5 rounded-full bg-brand dark:bg-primary" />
          Sleep Score
        </span>
      </div>
      <h2 className="text-xl leading-tight text-foreground">All metrics</h2>
      <p className="w-[223px] text-sm leading-[1.25] text-foreground">
        Everything your connected sources have written today.
      </p>
    </TwinCard>
  )
}

/* ---------------------------------------------------------- metric table --- */

export type MetricTableRow = { metric: string; latest: string; trend: string }

/** The doctor's lavender table: Metric, Latest, Trend, with hairlines between rows. */
export function MetricTable({ label, rows }: { label: string; rows: MetricTableRow[] }) {
  return (
    <div className="w-full rounded-[40px] border border-lavender bg-lavender p-2 shadow-[inset_0_0_30px_rgb(66_0_128/0.2)] dark:border-white/10 dark:bg-white/8">
      <table className="w-full table-fixed border-collapse text-start" aria-label={label}>
        <thead>
          <tr className="border-b border-[#dadada] text-xs leading-none text-subtle dark:border-white/10">
            {["Metric", "Latest", "Trend"].map((heading) => (
              <th key={heading} scope="col" className="px-3 py-2.5 text-start font-normal first:ps-3">
                {heading}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr
              key={row.metric}
              className="border-b border-[#dadada] text-[15px] leading-[1.2] last:border-b-0 dark:border-white/10"
            >
              <th scope="row" className="px-3 py-3.5 text-start font-medium text-foreground">
                {row.metric}
              </th>
              <td className="px-3 py-3.5 text-subtle tabular-nums">{row.latest}</td>
              <td className="px-3 py-3.5 text-subtle">{row.trend}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
