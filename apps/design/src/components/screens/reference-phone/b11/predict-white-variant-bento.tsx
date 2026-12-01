import { RingPage } from "./parts"

export const title = "Predict White / Variant: Bento"

// Figma 903:6309: "Form, bento" (Variant D): the Form ring at 76 with "Steady", a Good to know
// note, and the five-tab dock with Home selected.
export default function PredictWhiteVariantBento() {
  return <RingPage title="Form, bento" lead="Variant D" dock="home" />
}
