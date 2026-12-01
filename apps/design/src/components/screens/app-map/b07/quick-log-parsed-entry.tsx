import { GoodToKnow, LogCard, PageAction, PlainPage } from "./parts"

export const title = "Quick log / Parsed entry"

// Figma 915:1000: "Here is what we heard". The parsed meal (dal, roti), time
// 1:20 pm and about 520 calories, a note, and Save.
export default function QuickLogParsedEntry() {
  return (
    <PlainPage title="Here is what we heard" lead="Edit if needed." back>
      <LogCard title="Meal" detail="Dal, roti" />
      <LogCard title="Time" detail="1:20 pm" />
      <LogCard title="Calories" detail="about 520" />
      <GoodToKnow>Placeholder content for design review. Values are examples.</GoodToKnow>
      <PageAction>Save</PageAction>
    </PlainPage>
  )
}
