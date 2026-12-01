import { ChoiceCards, FlowPage, GoodToKnow, PLACEHOLDER_NOTE, PredictButton } from "./parts"

export const title = "Quick log / Mood"

// Figma 903:5351: quick log of mood. "How do you feel?", pick one of Great
// (energised and calm), Okay (fine, nothing special) or Low (tired or flat),
// the Good to know card and Save.
export default function QuickLogMood() {
  return (
    <FlowPage title="How do you feel?" lead="Pick one.">
      <ChoiceCards
        label="Mood"
        choices={[
          { title: "Great", text: "Energised and calm." },
          { title: "Okay", text: "Fine, nothing special." },
          { title: "Low", text: "Tired or flat." },
        ]}
      />
      <GoodToKnow>{PLACEHOLDER_NOTE}</GoodToKnow>
      <PredictButton block>Save</PredictButton>
    </FlowPage>
  )
}
