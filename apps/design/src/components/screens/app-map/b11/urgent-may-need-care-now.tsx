import { ShieldIcon } from "lucide-react"

import { PredictButton } from "@workspace/ui/predict/app"

import { CentredState, SoftAction, WhitePage } from "./parts"

export const title = "Urgent: may need care now"

// Figma 915:1571: the urgent state from Quick log. A shield in a lavender disc,
// "This may need care now", the advice to call emergency services, then Call
// emergency and Not urgent.
export default function UrgentMayNeedCareNow() {
  return (
    <WhitePage back={false}>
      <CentredState
        icon={<ShieldIcon strokeWidth={1.5} />}
        title="This may need care now"
        text="If you have chest pain or trouble breathing, call emergency services."
      />
      <PredictButton block>Call emergency</PredictButton>
      <SoftAction>Not urgent</SoftAction>
    </WhitePage>
  )
}
