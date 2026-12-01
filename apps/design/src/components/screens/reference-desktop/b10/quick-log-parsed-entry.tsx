import { Actions, DesktopPage, FactCard, GoodToKnow } from "./parts"

export const title = "Quick log / Parsed entry"

const FIELDS = [
  { title: "Meal", text: "Dal, roti" },
  { title: "Time", text: "1:20 pm" },
  { title: "Calories", text: "about 520" },
]

// Figma 903:15541: a spoken log read back on desktop, "Here is what we heard": meal, time and calories, with Save.
export default function QuickLogParsedEntry() {
  return (
    <DesktopPage title="Here is what we heard" lead="Edit if needed." aside={<GoodToKnow />}>
      {FIELDS.map((field) => (
        <FactCard key={field.title} title={field.title} text={field.text} />
      ))}
      <Actions primary="Save" />
    </DesktopPage>
  )
}
