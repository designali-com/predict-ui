import { RingPage } from "./parts"

export const title = "Predict White / Variant: Ranked"

// Figma 903:6344: "Form, ranked" (Variant E): the Form ring at 76 with "Steady", a Good to know
// note, and the five-tab dock with Home selected.
export default function PredictWhiteVariantRanked() {
  return <RingPage title="Form, ranked" lead="Variant E" dock="home" />
}
