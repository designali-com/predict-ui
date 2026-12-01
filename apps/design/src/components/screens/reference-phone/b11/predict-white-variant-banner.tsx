import { RingPage } from "./parts"

export const title = "Predict White / Variant: Banner"

// Figma 903:6274: "Form, banner" (Variant C): the Form ring at 76 with "Steady", a Good to know
// note, and the five-tab dock with Home selected.
export default function PredictWhiteVariantBanner() {
  return <RingPage title="Form, banner" lead="Variant C" dock="home" />
}
