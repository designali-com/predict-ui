import { PredictButton } from "@workspace/ui/predict/app"

import { ChatBubble, GoodToKnow, LogField, SentBubble, WhitePage } from "./parts"

export const title = "Quick log / Chat confirm"

// Figma 903:5177: Quick log asks before saving: "Morning run 5 km", the
// suggested 5 km run of about 30 min, "Confirm or edit", and Confirm.
export default function QuickLogChatConfirm() {
  return (
    <WhitePage title="Quick log" back={false}>
      <SentBubble>Morning run 5 km</SentBubble>
      <ChatBubble>Add a 5 km run, about 30 min? Confirm below.</ChatBubble>
      <LogField placeholder="Confirm or edit" />
      <GoodToKnow>Placeholder content for design review. Values are examples.</GoodToKnow>
      <PredictButton block>Confirm</PredictButton>
    </WhitePage>
  )
}
