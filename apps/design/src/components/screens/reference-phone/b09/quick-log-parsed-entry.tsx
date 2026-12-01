import { PredictButton } from "@workspace/ui/predict/app"

import { EntryCard, GoodToKnow, WhitePage } from "./parts"

export const title = "Quick log / Parsed entry"

// Figma 903:5671: what Quick log heard from a voice note: meal (dal, roti),
// time (1:20 pm), about 520 calories, "Good to know" and Save.
const FIELDS = [
  { title: "Meal", text: "Dal, roti" },
  { title: "Time", text: "1:20 pm" },
  { title: "Calories", text: "about 520" },
]

export default function QuickLogParsedEntry() {
  return (
    <WhitePage title="Here is what we heard" lead="Edit if needed.">
      {FIELDS.map((field) => (
        <EntryCard key={field.title} title={field.title} text={field.text} />
      ))}
      <GoodToKnow>Placeholder content for design review. Values are examples.</GoodToKnow>
      <PredictButton block>Save</PredictButton>
    </WhitePage>
  )
}
