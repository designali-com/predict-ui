import { User } from "lucide-react"

import { ClinicianRow } from "@workspace/ui/predict/app/clinician"

import { DoctorPage, IconTileFor, PageCard, PageHeading, RowList } from "./parts"

export const title = "Physiotherapist: patients"

const PATIENTS = ["Anita D.", "Priya S.", "Kabir M.", "Rohan K."]

// Figma 1270:44237: a physiotherapist's patient list at Mehta Health: names only, each opening on the exercise programme.
export default function PhysiotherapistPatients() {
  return (
    <DoctorPage top={138}>
      <PageCard>
        <PageHeading title="Patients" lead="Mehta Health, physiotherapist" />
      </PageCard>
      <PageCard className="gap-1.5">
        <RowList className="gap-1.5">
          {PATIENTS.map((name) => (
            <ClinicianRow
              key={name}
              leading={
                <IconTileFor>
                  <User aria-hidden="true" strokeWidth={1.75} />
                </IconTileFor>
              }
              title={<span className="font-normal">{name}</span>}
            />
          ))}
        </RowList>
        <p className="w-[274px] px-2 text-[13px] leading-[1.25] text-subtle">
          Names only. A patient opens on their exercise programme. Predict shows you no readings or reports.
        </p>
      </PageCard>
    </DoctorPage>
  )
}
