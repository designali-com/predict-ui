import { PredictButton } from "@workspace/ui/predict/app"

import { GoodToKnow, PLACEHOLDER_CONTENT, TintField, WhitePage } from "./parts"

export const title = "Doctor dashboard / Add patient"

// Figma 903:9238: a form to invite a patient by phone (name, phone with +91, birth date) and "Send invite".
export default function DoctorDashboardAddPatient() {
  return (
    <WhitePage title="Add patient" lead="Invite by phone.">
      <TintField label="Name" placeholder="Patient name" autoComplete="name" />
      <TintField label="Phone" placeholder="+91" type="tel" inputMode="tel" autoComplete="tel" />
      <TintField label="Birth date" placeholder="DD / MM / YYYY" inputMode="numeric" autoComplete="bday" />
      <GoodToKnow>{PLACEHOLDER_CONTENT}</GoodToKnow>
      <PredictButton block>Send invite</PredictButton>
    </WhitePage>
  )
}
