import { FileText } from "lucide-react"

import { ClinicianRow } from "@workspace/ui/predict/app/clinician"

import { CardNote, DoctorPage, IconTileFor, PageCard, PageHeading, RowList } from "./parts"

export const title = "Patient stopped sharing"

// Figma 1270:43776: Rohan K.'s Data tab after he stopped sharing wearables: what he still shares, the hidden wearable data, and Reports.
export default function PatientStoppedSharing() {
  return (
    <DoctorPage tabs="data" top={193}>
      <PageCard className="px-[30px]">
        <PageHeading
          title="Rohan K."
          lead="Shares reports, wearables, medicines, food and exercise with Mehta Health. Not shared: mood."
        />
      </PageCard>
      <PageCard>
        <CardNote title="Wearable data: not shared">
          Past and new readings are both hidden. Visit pages, reviews and plans you made stay. Only Rohan can turn this
          back on.
        </CardNote>
      </PageCard>
      <PageCard className="py-[33px]">
        <RowList>
          <ClinicianRow
            leading={
              <IconTileFor>
                <FileText aria-hidden="true" strokeWidth={1.75} />
              </IconTileFor>
            }
            title="Reports"
            description="Newest 12 Nov"
          />
        </RowList>
      </PageCard>
    </DoctorPage>
  )
}
