"use client"

import * as React from "react"
import { Gauge, Pill, TrendingUp, User, Utensils } from "lucide-react"

import { cn } from "@workspace/ui/lib/utils"
import { AppTabs, AppTabsList, AppTabsTrigger } from "@workspace/ui/predict/app/app-glass"
import { SurfaceCard } from "@workspace/ui/predict/app/surface-card"

import { DesktopScreen } from "../../desktop-screen"
import { Actions, DesktopPage, GoodToKnow, ListCard, ToneChip, WideLayout } from "../b03/parts"
import { StatTile } from "../b01/parts"

// Shared parts of the "Reference layouts > Desktop views" frames, batch b16.
// The patient page chrome, layouts, cards and chips come read-only from b01 / b03 / b09;
// this file adds the doctor's top navigation and page, the comparison and table cards,
// the reserved DXA metric page and the dialog over a blacked-out page.

export { Actions, GoodToKnow, ToneChip } from "../b03/parts"
export { RowsCard } from "../b09/parts"
export { OptionCard } from "../b11/parts"
export { TintField } from "../b01/parts"

export const PLACEHOLDER = "Placeholder content for design review. Values are examples."
export const NOT_REVIEWED = "Placeholder values for design review. Not clinically reviewed."

/* ------------------------------------------------------------------ doctor chrome */

const DOCTOR_NAV = [
  { value: "patients", label: "Patients", icon: User },
  { value: "dashboard", label: "Dashboard", icon: Gauge },
  { value: "nutrition", label: "Nutrition", icon: Utensils },
  { value: "exercises", label: "Exercises", icon: TrendingUp },
  { value: "prescriptions", label: "Prescriptions", icon: Pill },
  { value: "profile", label: "Profile", icon: User },
] as const

export type DoctorTab = (typeof DOCTOR_NAV)[number]["value"]

/** The doctor's 64px violet top navigation: "Predict" and six sections, the current one a lavender glass pill. */
function DoctorNav({ active }: { active: DoctorTab }) {
  return (
    <nav
      aria-label="Doctor"
      className="absolute top-[43px] left-[47px] z-20 flex h-16 w-[1826px] items-center justify-between gap-6 rounded-full bg-brand px-6 py-2"
    >
      <span className="text-2xl leading-none font-medium text-white">Predict</span>
      <span aria-hidden="true" className="h-6 w-2.5 shrink-0" />
      <AppTabs defaultValue={active} className="flex-1">
        <AppTabsList className="flex h-11 w-full items-center justify-between gap-6 bg-transparent p-0 [&_[data-glass-highlight]]:bg-lavender [&_[data-glass-highlight]_span]:bg-lavender">
          {DOCTOR_NAV.map(({ value, label, icon: Icon }) => (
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

/** Root of a doctor screen: page, violet fade at the bottom and the doctor navigation. */
function DoctorShell({ active, children }: { active: DoctorTab; children?: React.ReactNode }) {
  return (
    <DesktopScreen>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-[289px] bg-linear-to-t from-brand to-transparent blur-[0.5px]"
      />
      <DoctorNav active={active} />
      {children}
    </DesktopScreen>
  )
}

/**
 * A doctor page: the navigation, a centred title and lead, the 1006px main column
 * (with optional actions under it) and "Good to know" in the 514px side column.
 */
export function DoctorPage({
  active,
  title,
  lead,
  primary,
  note = PLACEHOLDER,
  children,
}: {
  active: DoctorTab
  title: React.ReactNode
  lead?: React.ReactNode
  primary?: React.ReactNode
  note?: React.ReactNode
  children: React.ReactNode
}) {
  return (
    <DoctorShell active={active}>
      <WideLayout title={title} lead={lead} side={<GoodToKnow>{note}</GoodToKnow>}>
        {children}
        {primary ? <Actions primary={primary} /> : null}
      </WideLayout>
    </DoctorShell>
  )
}

/* ------------------------------------------------------------------ cards */

export type CompareItem = {
  label: string
  value: string
  status: string
  tone?: "success" | "warning"
}

/** Lavender card of readings: a medium name, a grey value and a green or amber chip, hairlines between. */
export function CompareCard({ items, label }: { items: CompareItem[]; label: string }) {
  return (
    <ListCard>
      <ul aria-label={label} className="flex w-full flex-col divide-y divide-border">
        {items.map((item) => (
          <li key={item.label} className="flex w-full items-center gap-2.5 px-3 py-3.5">
            <span className="min-w-0 flex-1 text-base leading-none font-medium text-foreground">{item.label}</span>
            <span className="shrink-0 text-[15px] leading-none whitespace-nowrap text-subtle tabular-nums">
              {item.value}
            </span>
            <ToneChip tone={item.tone ?? "success"}>{item.status}</ToneChip>
          </li>
        ))}
      </ul>
    </ListCard>
  )
}

/** Lavender card holding a three-column table: 12px grey headings, then medium name and grey cells. */
export function TableCard({
  label,
  columns,
  rows,
}: {
  label: string
  columns: [string, string, string]
  rows: [string, string, string][]
}) {
  return (
    <ListCard>
      <table aria-label={label} className="w-full table-fixed border-collapse text-start">
        <thead>
          <tr className="border-b border-border">
            {columns.map((column) => (
              <th
                key={column}
                scope="col"
                className="px-3 py-2.5 text-start text-xs leading-none font-normal text-subtle first:ps-3 [&:not(:first-child)]:ps-1.5"
              >
                {column}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-border">
          {rows.map(([name, second, third]) => (
            <tr key={name}>
              <th scope="row" className="px-3 py-3.5 text-start text-[15px] leading-none font-medium text-foreground">
                {name}
              </th>
              <td className="py-3.5 ps-1.5 pe-3 text-[15px] leading-none text-subtle">{second}</td>
              <td className="py-3.5 ps-1.5 pe-3 text-[15px] leading-none text-subtle">{third}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </ListCard>
  )
}

/* ------------------------------------------------------------------ reserved DXA metric */

/** A 966 × 200 line over the last 14 days, the newest reading a dot. */
function TrendLine({ values, label }: { values: number[]; label: string }) {
  const width = 966
  const height = 200
  const min = Math.min(...values)
  const max = Math.max(...values)
  const x = (i: number) => 4 + (i * (width - 8)) / (values.length - 1)
  const y = (v: number) => height - 10 - ((v - min) / (max - min || 1)) * (height - 20)
  const points = values.map((v, i) => `${x(i)},${y(v)}`).join(" ")
  const last = values.length - 1
  return (
    <svg
      role="img"
      aria-label={label}
      width={width}
      height={height}
      viewBox={`0 0 ${width} ${height}`}
      className="max-w-full text-brand dark:text-primary"
    >
      <polyline points={points} fill="none" stroke="currentColor" strokeWidth={2.5} strokeLinejoin="round" />
      <circle cx={x(last)} cy={y(values[last]!)} r={5} fill="currentColor" />
    </svg>
  )
}

/**
 * A reserved DXA measure: the patient navigation on Today, the lavender trend card
 * with "--" and an amber "Reserved" chip, and "--" low / average / high tiles.
 */
export function ReservedMetricPage({ title, unit, values }: { title: string; unit: string; values: number[] }) {
  return (
    <DesktopPage active="today">
      <WideLayout
        title={title}
        side={
          <>
            <div className="flex w-full gap-2.5">
              <StatTile label="Low" value="--" />
              <StatTile label="Average" value="--" />
              <StatTile label="High" value="--" />
            </div>
            <GoodToKnow>{NOT_REVIEWED}</GoodToKnow>
          </>
        }
      >
        <SurfaceCard tone="lavender" padding="md" className="w-full gap-2.5">
          <p className="flex items-end gap-2 leading-none">
            <span className="text-[72px] font-medium text-foreground" aria-label="No value yet">
              --
            </span>
            <span className="text-lg text-subtle">{unit}</span>
          </p>
          <span className="self-start">
            <ToneChip tone="warning">Reserved</ToneChip>
          </span>
          <TrendLine values={values} label={`${title} over the last 14 days, placeholder`} />
          <div className="flex w-full justify-between text-xs leading-none text-subtle">
            <span>14 days ago</span>
            <span>Latest</span>
          </div>
        </SurfaceCard>
      </WideLayout>
    </DesktopPage>
  )
}

/* ------------------------------------------------------------------ dialog */

/**
 * A 640px white dialog centred over the doctor page, which is blacked out behind it:
 * a 28px title, a grey line, its content, then the actions.
 */
export function DoctorDialog({
  id,
  active,
  title,
  text,
  actions,
  children,
}: {
  id: string
  active: DoctorTab
  title: string
  text: string
  actions: React.ReactNode
  children: React.ReactNode
}) {
  return (
    <DoctorShell active={active}>
      <div aria-hidden="true" className="absolute inset-0 z-30 bg-black" />
      <section
        role="dialog"
        aria-modal="true"
        aria-labelledby={`${id}-title`}
        aria-describedby={`${id}-text`}
        className={cn(
          "absolute top-1/2 left-1/2 z-40 flex w-[640px] -translate-x-1/2 -translate-y-1/2 flex-col items-start gap-4 rounded-[28px] bg-background p-8 text-foreground"
        )}
      >
        <h2 id={`${id}-title`} className="text-[28px] leading-none font-medium">
          {title}
        </h2>
        <p id={`${id}-text`} className="text-base leading-[22px] text-subtle">
          {text}
        </p>
        {children}
        {actions}
      </section>
    </DoctorShell>
  )
}
