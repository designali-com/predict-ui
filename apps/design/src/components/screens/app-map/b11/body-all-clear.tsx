import { CheckIcon } from "lucide-react"

import { PredictButton } from "@workspace/ui/predict/app"

import { CentredState, WhitePage } from "./parts"

export const title = "Body: all clear"

// Figma 917:1720: Body when nothing is out of range. A tick in a lavender disc,
// "All clear", "Everything is in range." and Back to Body. (The app map shows
// this frame dimmed.)
export default function BodyAllClear() {
  return (
    <WhitePage back={false}>
      <CentredState icon={<CheckIcon strokeWidth={1.5} />} title="All clear" text="Everything is in range." />
      <PredictButton block>Back to Body</PredictButton>
    </WhitePage>
  )
}
