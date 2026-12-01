import { PredictButton } from "@workspace/ui/predict/app"

import { GoodToKnow, PatientTable, PLACEHOLDER_CONTENT, WhitePage } from "./parts"

export const title = "Doctor dashboard / Patient list"

// Figma 903:9201: the doctor's 24 active patients as a table (name, last visit, status), "Good to know" and "Add patient".
const PATIENTS = [
  { name: "Shivam K.", lastVisit: "12 Nov", status: "Report ready" },
  { name: "Priya S.", lastVisit: "09 Nov", status: "Awaiting test" },
  { name: "Rahul M.", lastVisit: "02 Nov", status: "Review needed" },
  { name: "Anita D.", lastVisit: "28 Oct", status: "Stable" },
]

export default function DoctorDashboardPatientList() {
  return (
    <WhitePage title="Patients" lead="24 active" back={false}>
      <PatientTable patients={PATIENTS} />
      <GoodToKnow>{PLACEHOLDER_CONTENT}</GoodToKnow>
      <PredictButton block>Add patient</PredictButton>
    </WhitePage>
  )
}
