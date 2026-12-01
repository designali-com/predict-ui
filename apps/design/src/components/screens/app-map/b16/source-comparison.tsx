import { ChipList, GoodToKnow, WhitePage } from "./parts"

export const title = "Source comparison"

// Figma 915:12054: Doctor view comparing sources for resting heart rate. Apple
// Watch 58 bpm (Used) and Home scale 61 bpm (Different), then "Good to know".

export default function SourceComparison() {
  return (
    <WhitePage title="Source comparison" lead="Resting heart rate" back={false}>
      <ChipList
        rows={[
          { label: "Apple Watch", value: "58 bpm", status: "Used" },
          { label: "Home scale", value: "61 bpm", status: "Different", warning: true },
        ]}
      />
      <GoodToKnow>Placeholder content for design review. Values are examples.</GoodToKnow>
    </WhitePage>
  )
}
