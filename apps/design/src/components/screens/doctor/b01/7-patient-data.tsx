import { FileTextIcon, WatchIcon } from "lucide-react"

import { ClinicianRow, MetricRow } from "@workspace/ui/predict/app/clinician"
import { BarsGlyph, ProgressGlyph, RangeDotsGlyph } from "@workspace/ui/predict/app/metric-charts"
import { IconTile } from "@workspace/ui/predict/app/person-avatar"

import { CardList, DoctorCard, PatientScene } from "./parts"

export const title = "7 Patient, Data"

// Figma 1270:7507: Rohan's Data: resting heart rate, HRV, sleep and steps from the watch, then reports and devices.
export default function PatientData() {
  return (
    <PatientScene tab="data">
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
            glyph={<RangeDotsGlyph values={[0.5, 0.7, 0.3, 0.6, 0.4, 0.5]} />}
            title="HRV, SDNN"
            description="Inside their usual so far"
            value={62}
            unit="ms"
          />
          <MetricRow
            glyph={<ProgressGlyph value={0.77} usual={0.86} />}
            title="Sleep"
            description="40 min under their usual"
            value="7 h 40 m"
          />
          <MetricRow
            glyph={<BarsGlyph values={[0.7, 0.5, 1, 0.36, 0.64, 0.75, 0.86]} />}
            title="Steps"
            description="Yesterday"
            value="8,420"
          />
        </CardList>
      </DoctorCard>
      <DoctorCard>
        <CardList className="gap-3">
          <ClinicianRow
            leading={
              <IconTile>
                <FileTextIcon strokeWidth={1.75} />
              </IconTile>
            }
            title="Reports"
            description="Newest 12 Nov"
          />
          <ClinicianRow
            leading={
              <IconTile>
                <WatchIcon strokeWidth={1.75} />
              </IconTile>
            }
            title="Devices"
            description="Apple Watch, synced today. Garmin Forerunner, synced today, not worn last night. Home scale, nothing since Monday."
          />
        </CardList>
      </DoctorCard>
    </PatientScene>
  )
}
