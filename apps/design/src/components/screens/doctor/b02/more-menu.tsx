import { FileText, Share, Shield, User } from "lucide-react"

import { ClinicianRow } from "@workspace/ui/predict/app/clinician"

import { DoctorPage, IconTileFor, OverviewCards, PageSheet, PatientStrip, RowList, SecondAction } from "./parts"

export const title = "More menu"

const ACTIONS = [
  { label: "Edit patient", icon: User },
  { label: "Share or export", icon: Share },
  { label: "Remove patient", icon: Shield },
]

// Figma 1270:44656: Rohan K.'s Overview with the More sheet open: Edit patient, Share or export, Remove patient, and Cancel.
export default function MoreMenu() {
  return (
    <DoctorPage
      tabs="overview"
      top={198}
      gap={17}
      overlay={
        <PageSheet top={507} title="Rohan K.">
          <RowList className="gap-[15px]" aria-label="More for Rohan K.">
            {ACTIONS.map(({ label, icon: Icon }) => (
              <ClinicianRow
                key={label}
                leading={
                  <IconTileFor>
                    <Icon aria-hidden="true" strokeWidth={1.75} />
                  </IconTileFor>
                }
                title={<span className="font-normal">{label}</span>}
              />
            ))}
          </RowList>
          <SecondAction>Cancel</SecondAction>
        </PageSheet>
      }
    >
      <PatientStrip />
      <OverviewCards reportIcon={<FileText aria-hidden="true" strokeWidth={1.75} />} />
    </DoctorPage>
  )
}
