import { FileText } from "lucide-react"

import { DoctorPage, MainAction, OverviewCards, PatientStrip, SavedToast } from "./parts"

export const title = "Edit patient: saved"

// Figma 1270:44999: back on Rohan K.'s Overview after editing: the report, readings, Review the report, and the Changes saved toast.
export default function EditPatientSaved() {
  return (
    <DoctorPage tabs="overview" top={198} gap={17} overlay={<SavedToast top={699}>Changes saved.</SavedToast>}>
      <PatientStrip />
      <OverviewCards reportIcon={<FileText aria-hidden="true" strokeWidth={1.75} />}>
        <MainAction>Review the report</MainAction>
      </OverviewCards>
    </DoctorPage>
  )
}
