import { FileTextIcon, UserRoundIcon } from "lucide-react"

import { ClinicianRow, MetricRow, StatusChip } from "@workspace/ui/predict/app/clinician"
import { ProgressGlyph, RangeDotsGlyph } from "@workspace/ui/predict/app/metric-charts"
import { IconTile } from "@workspace/ui/predict/app/person-avatar"
import { PredictButton } from "@workspace/ui/predict/app/predict-button"

import { CardList, DoctorCard, PatientScene } from "./parts"

export const title = "3 Patient, Overview"

// Figma 1270:6639: Rohan's Overview: the 12 Nov report waiting 13 days, his page for the visit, resting heart rate, sleep, Vitamin D and Review the report.
export default function PatientOverview() {
  return (
    <PatientScene tab="overview">
      <DoctorCard>
        <CardList className="gap-3">
          <ClinicianRow
            static
            leading={
              <IconTile>
                <FileTextIcon strokeWidth={1.75} />
              </IconTile>
            }
            title="12 Nov report"
            description="Apollo Diagnostics. Waiting 13 days"
          />
          <ClinicianRow
            leading={
              <IconTile>
                <UserRoundIcon strokeWidth={1.75} />
              </IconTile>
            }
            title="Page for your visit"
            description="Shared by Rohan"
          />
        </CardList>
      </DoctorCard>
      <DoctorCard>
        <CardList className="gap-3">
          <MetricRow
            glyph={<RangeDotsGlyph values={[0.5, 0.7, 0.3, 0.6, 0.4, 0.5]} />}
            title="Resting heart rate"
            description="Inside their usual so far"
            value={58}
            unit="bpm"
          />
          <MetricRow
            glyph={<ProgressGlyph value={0.77} usual={0.86} />}
            title="Sleep"
            description="40 min under their usual"
            value="7 h 40 m"
          />
          <ClinicianRow
            static
            title="Vitamin D"
            meta="31 ng/mL"
            trailing={<StatusChip className="w-[120px]">Was 18</StatusChip>}
            className="px-3 py-3.5"
          />
        </CardList>
        <PredictButton block>Review the report</PredictButton>
      </DoctorCard>
    </PatientScene>
  )
}
