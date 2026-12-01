import { PredictButton } from "@workspace/ui/predict/app"

import { EntryCard, GoodToKnow, WhitePage } from "./parts"

export const title = "Quick log / Quick log: Today"

// Figma 903:5608: Today's log so far: lunch (520 kcal), a 5 km run and six
// glasses of water, "Good to know", Log something, and the dock on Add.
const ENTRIES = [
  { title: "Lunch", text: "520 kcal" },
  { title: "Run", text: "5 km" },
  { title: "Water", text: "6 glasses" },
]

export default function QuickLogQuickLogToday() {
  return (
    <WhitePage title="Today" lead="Your log so far." back={false} dock="add">
      {ENTRIES.map((entry) => (
        <EntryCard key={entry.title} title={entry.title} text={entry.text} />
      ))}
      <GoodToKnow>Placeholder content for design review. Values are examples.</GoodToKnow>
      <PredictButton block>Log something</PredictButton>
    </WhitePage>
  )
}
