import * as React from "react"

import { GoodToKnow, LavenderCard, MeasureList, type MeasureRow } from "../../app-map/b01/parts"
import { Hairline, StatTiles, StatusChip, TrendLine, WhitePage } from "../../app-map/b05/parts"

// Shared parts of reference phone batch 16: the wearable body-composition pages
// (generic history, home scale, clinic analyser, reserved DXA) and the doctor
// dashboard. They repeat the app map's white pages, so the page, lavender
// cards, row list, status chip, 14-day line, stat tiles and "Good to know" are
// imported read-only from app-map b01 and b05, and the tinted field from b04.
// Built here: the list page, the metric page (with an amber "Reserved" chip
// for DXA) and the patient table.

export { GoodToKnow, LavenderCard, WhitePage }
export { TintField } from "../../app-map/b04/parts"

export const PLACEHOLDER_CONTENT = "Placeholder content for design review. Values are examples."
const PLACEHOLDER_VALUES = "Placeholder values for design review. Not clinically reviewed."

/** A white page with a lead, a lavender list of rows and "Good to know". */
export function MeasureListPage({ title, lead, rows }: { title: string; lead: string; rows: MeasureRow[] }) {
  return (
    <WhitePage title={title} lead={lead}>
      <MeasureList rows={rows} />
      <GoodToKnow>{PLACEHOLDER_CONTENT}</GoodToKnow>
    </WhitePage>
  )
}

/**
 * A body measure over 14 days: the big reading and unit, a status chip, the
 * line (`points` are 14 y positions in the 314 × 120 chart, top is 0), its
 * ends, then Low / Average / High and "Good to know". `reserved` shows "--"
 * values and the amber "Reserved" chip of the DXA pages.
 */
export function MetricDetailPage({
  title,
  value,
  unit,
  points,
  low,
  average,
  high,
  reserved = false,
}: {
  title: string
  value: string
  unit: string
  points: number[]
  low: string
  average: string
  high: string
  reserved?: boolean
}) {
  return (
    <WhitePage title={title}>
      <LavenderCard className="gap-2.5">
        <p className="flex items-end gap-2 leading-none whitespace-nowrap">
          <span className="text-[56px] font-medium text-foreground tabular-nums">{value}</span>
          <span className="pb-1.5 text-lg text-subtle">{unit}</span>
        </p>
        <StatusChip tone={reserved ? "warning" : "success"} className="self-start">
          {reserved ? "Reserved" : "In your usual range"}
        </StatusChip>
        <TrendLine
          points={points}
          label={
            reserved
              ? `${title} over the last 14 days. Reserved, no reading yet.`
              : `${title} over the last 14 days, ending at ${value} ${unit}.`
          }
        />
        <div className="flex w-full justify-between text-xs leading-none text-subtle">
          <span>14 days ago</span>
          <span>Latest</span>
        </div>
      </LavenderCard>
      <StatTiles
        stats={[
          { label: "Low", value: low },
          { label: "Average", value: average },
          { label: "High", value: high },
        ]}
      />
      <GoodToKnow>{PLACEHOLDER_VALUES}</GoodToKnow>
    </WhitePage>
  )
}

export type PatientRow = { name: string; lastVisit: string; status: string }

/** The lavender patient table: a 12px header row, then name, last visit and status. */
export function PatientTable({ patients }: { patients: PatientRow[] }) {
  return (
    <LavenderCard padding="none" className="p-2">
      <table className="w-full table-fixed border-collapse text-start">
        <thead>
          <tr className="text-xs leading-none text-subtle">
            <th scope="col" className="px-3 py-2.5 text-start font-normal">Name</th>
            <th scope="col" className="px-3 py-2.5 text-start font-normal">Last visit</th>
            <th scope="col" className="px-3 py-2.5 text-start font-normal">Status</th>
          </tr>
        </thead>
        <tbody>
          {patients.map((patient) => (
            <React.Fragment key={patient.name}>
              <tr aria-hidden>
                <td colSpan={3} className="p-0">
                  <Hairline />
                </td>
              </tr>
              <tr className="text-[15px] leading-none">
                <th scope="row" className="px-3 py-3.5 text-start font-medium text-foreground">
                  {patient.name}
                </th>
                <td className="px-3 py-3.5 text-subtle tabular-nums">{patient.lastVisit}</td>
                <td className="px-3 py-3.5 text-subtle">{patient.status}</td>
              </tr>
            </React.Fragment>
          ))}
        </tbody>
      </table>
    </LavenderCard>
  )
}
