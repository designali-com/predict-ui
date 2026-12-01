import { PredictButton } from "@workspace/ui/predict/app"

import { GoodToKnow } from "../b01/parts"
import { FlowPage } from "../b04/parts"
import { PickCards } from "./parts"

export const title = "Mood"

// Figma 915:1228: Quick log, mood: "How do you feel?", pick one of Great,
// Okay or Low, a Good to know note and Save.

export default function Mood() {
  return (
    <FlowPage title="How do you feel?" lead="Pick one.">
      <PickCards
        label="How do you feel?"
        options={[
          { title: "Great", text: "Energised and calm." },
          { title: "Okay", text: "Fine, nothing special." },
          { title: "Low", text: "Tired or flat." },
        ]}
      />
      <GoodToKnow>Placeholder content for design review. Values are examples.</GoodToKnow>
      <PredictButton block>Save</PredictButton>
    </FlowPage>
  )
}
