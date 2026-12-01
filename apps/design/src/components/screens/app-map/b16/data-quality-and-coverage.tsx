import { ChipList, GoodToKnow, WhitePage } from "./parts"

export const title = "Data quality and coverage"

// Figma 915:12080: Doctor view of wearable coverage over the last 14 days.
// Sleep and heart rate are Good, temperature (6 of 14 nights) is Low.

export default function DataQualityAndCoverage() {
  return (
    <WhitePage title="Data quality" lead="Last 14 days" back={false}>
      <ChipList
        rows={[
          { label: "Sleep", value: "13 of 14 nights", status: "Good" },
          { label: "Heart rate", value: "12 of 14 days", status: "Good" },
          { label: "Temperature", value: "6 of 14 nights", status: "Low", warning: true },
        ]}
      />
      <GoodToKnow>Placeholder content for design review. Values are examples.</GoodToKnow>
    </WhitePage>
  )
}
