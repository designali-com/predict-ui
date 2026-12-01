import { FileTextIcon } from "lucide-react"

import { ClinicianRow } from "@workspace/ui/predict/app/clinician"
import { IconTile } from "@workspace/ui/predict/app/person-avatar"
import { PredictButton } from "@workspace/ui/predict/app/predict-button"

import { CardList, CardNote, DoctorCard, PatientScene } from "./parts"

export const title = "6 Reviewed"

// Figma 1270:7392: Rohan's Overview after the review: the 12 Nov report reviewed except ferritin, what Rohan reads, and Next patient, Kabir M.
export default function Reviewed() {
  return (
    <PatientScene tab="overview">
      <DoctorCard>
        <CardList>
          <ClinicianRow
            leading={
              <IconTile>
                <FileTextIcon strokeWidth={1.75} />
              </IconTile>
            }
            title="12 Nov report"
            description="Reviewed 25 Nov, except ferritin"
            meta="Edit note"
          />
        </CardList>
      </DoctorCard>
      <DoctorCard>
        <CardNote title="What Rohan reads">
          Dr. Mehta, Physician, Mehta Health, Reg. no. 000000, read your 12 Nov report on 25 Nov. Ferritin is waiting,
          its unit is unclear. Next step: Ask Dr. Mehta about LDL, Thu 3 Dec. Reminder: Retest Vitamin D in March. This
          shows it was read. It is not a statement that all is well.
        </CardNote>
        <PredictButton block>Next patient, Kabir M.</PredictButton>
      </DoctorCard>
    </PatientScene>
  )
}
