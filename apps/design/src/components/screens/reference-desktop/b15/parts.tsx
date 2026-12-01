import * as React from "react"
import {
  Gauge,
  Link2,
  TrendingUp,
  User,
  UserRound,
  Utensils,
  type LucideIcon,
} from "lucide-react"
import { VioletBackdrop } from "@workspace/ui/predict/app/app-page"
import { PredictButton } from "@workspace/ui/predict/app/predict-button"
import { SurfaceCard } from "@workspace/ui/predict/app/surface-card"

import { DesktopScreen } from "../../desktop-screen"
import { DesktopPage, GoodToKnow, StatTile } from "../b01/parts"
import { TrendCard } from "../b08/parts"
import { ToneChip } from "../b03/parts"

// Shared parts of the "Reference layouts > Desktop views" frames, batch b15.
// The patient page chrome, cards and tiles come from b01, the trend card from b08,
// the tone chip from b03, the field and action from b02 (all read-only). This file
// adds the doctor's top navigation and page, the metric detail body, the rows with
// a reading and a status chip, and the three-column table of the doctor views.

export { DesktopPage, GoodToKnow, RowsCard } from "../b01/parts"
export { DesktopField, PrimaryAction } from "../b02/parts"

export const PLACEHOLDER = "Placeholder content for design review. Values are examples."
export const NOT_REVIEWED = "Placeholder values for design review. Not clinically reviewed."

/* ------------------------------------------------------------ doctor chrome */

type DoctorTab = "patients" | "dashboard" | "nutrition" | "exercises" | "prescriptions" | "profile"

const DOCTOR_NAV: { value: DoctorTab; label: string; Icon: LucideIcon }[] = [
  { value: "patients", label: "Patients", Icon: User },
  { value: "dashboard", label: "Dashboard", Icon: Gauge },
  { value: "nutrition", label: "Nutrition", Icon: Utensils },
  { value: "exercises", label: "Exercises", Icon: TrendingUp },
  { value: "prescriptions", label: "Prescriptions", Icon: Link2 },
  { value: "profile", label: "Profile", Icon: UserRound },
]

/** The doctor's violet top navigation: "Predict" and six sections, the current one in a lavender pill. */
function DoctorNav({ active }: { active: DoctorTab }) {
  return (
    <nav
      aria-label="Main"
      className="absolute top-[43px] left-[47px] flex h-16 w-[1826px] items-center justify-between gap-6 rounded-full bg-brand px-6 py-2"
    >
      <span className="text-2xl leading-none font-medium text-white">Predict</span>
      <span aria-hidden="true" className="h-6 w-2.5" />
      {DOCTOR_NAV.map(({ value, label, Icon }) =>
        value === active ? (
          <PredictButton
            key={value}
            variant="accent"
            size="md"
            aria-current="page"
            className="w-[140px] gap-3 px-3.5 text-base font-medium"
          >
            <Icon className="size-5" />
            {label}
          </PredictButton>
        ) : (
          <button
            type="button"
            key={value}
            className="flex h-11 w-[140px] items-center justify-center gap-3 rounded-full px-3.5 text-base text-white outline-none transition-colors hover:bg-white/10 focus-visible:ring-2 focus-visible:ring-white/50"
          >
            <Icon className="size-5" />
            {label}
          </button>
        )
      )}
    </nav>
  )
}

/**
 * A doctor page: the doctor navigation, a centred 40px title and lead, then a 1006px
 * main column and a 514px side column, 28px apart.
 */
export function DoctorPage({
  active = "dashboard",
  title,
  lead,
  aside,
  children,
}: {
  active?: DoctorTab
  title: React.ReactNode
  lead?: React.ReactNode
  aside?: React.ReactNode
  children: React.ReactNode
}) {
  return (
    <DesktopScreen>
      <VioletBackdrop variant="fade" fadeHeight={289} />
      <DoctorNav active={active} />
      <main className="absolute top-[179px] left-[47px] flex w-[1826px] flex-col gap-6 pb-6">
        <h1 className="w-full text-center text-[40px] leading-[46px] font-medium text-foreground">{title}</h1>
        {lead ? <p className="w-full text-center text-[17px] leading-5 text-subtle">{lead}</p> : null}
        <div className="flex w-full items-start gap-7">
          <div className="flex w-[1006px] shrink-0 flex-col gap-5">{children}</div>
          <div className="flex w-[514px] shrink-0 flex-col gap-4">{aside}</div>
        </div>
      </main>
    </DesktopScreen>
  )
}

/* ------------------------------------------------------------ metric detail */

interface MetricProps {
  title: string
  value: string
  unit: string
  /** The 14 readings of the line, oldest first. */
  values: number[]
  stats: [low: string, average: string, high: string]
  status?: string
  note?: string
}

function MetricAside({ stats, note }: { stats: MetricProps["stats"]; note: string }) {
  const [low, average, high] = stats
  return (
    <>
      <div className="flex w-full gap-2.5">
        <StatTile label="Low" value={low} />
        <StatTile label="Average" value={average} />
        <StatTile label="High" value={high} />
      </div>
      <GoodToKnow>{note}</GoodToKnow>
    </>
  )
}

/**
 * A measure in detail: the lavender trend card (value, unit, status, a 14-day line)
 * and, at the side, low / average / high tiles over "Good to know".
 */
export function MetricPage({
  title,
  value,
  unit,
  values,
  stats,
  status = "In your usual range",
  note = NOT_REVIEWED,
  doctor = false,
}: MetricProps & { doctor?: boolean }) {
  const Page = doctor ? DoctorPage : DesktopPage
  return (
    <Page title={title} aside={<MetricAside stats={stats} note={note} />}>
      <TrendCard value={value} unit={unit} status={status} values={values} label={`${title} over the last 14 days`} />
    </Page>
  )
}

/* ------------------------------------------------------------ rows and table */

export interface ChipRow {
  label: string
  value: string
  chip: string
  tone?: "success" | "warning"
}

/** Rows with a name, a grey reading and a status chip, divided by hairlines, in a lavender card. */
export function ChipRowsCard({ rows, label }: { rows: ChipRow[]; label: string }) {
  return (
    <SurfaceCard tone="lavender" padding="none" className="w-full p-2">
      <ul aria-label={label} className="flex flex-col divide-y divide-border">
        {rows.map((row) => (
          <li key={row.label} className="flex items-center gap-2.5 px-3 py-3.5">
            <span className="min-w-0 flex-1 text-base leading-5 font-medium text-foreground">{row.label}</span>
            <span className="shrink-0 text-[15px] leading-5 text-subtle tabular-nums">{row.value}</span>
            <ToneChip tone={row.tone ?? "success"}>{row.chip}</ToneChip>
          </li>
        ))}
      </ul>
    </SurfaceCard>
  )
}

/** A three-column table in a lavender card: 12px grey headings, then rows with a medium first cell. */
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
    <SurfaceCard tone="lavender" padding="none" className="w-full p-2">
      <table aria-label={label} className="w-full table-fixed border-collapse text-start">
        <thead>
          <tr className="border-b border-border">
            {columns.map((column) => (
              <th key={column} scope="col" className="px-3 py-2.5 text-start text-xs leading-[14px] font-normal text-subtle">
                {column}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-border">
          {rows.map(([first, second, third]) => (
            <tr key={first}>
              <th scope="row" className="px-3 py-3.5 text-start text-[15px] leading-[18px] font-medium text-foreground">
                {first}
              </th>
              <td className="px-3 py-3.5 text-[15px] leading-[18px] text-subtle tabular-nums">{second}</td>
              <td className="px-3 py-3.5 text-[15px] leading-[18px] text-subtle">{third}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </SurfaceCard>
  )
}
