import { ChipList, GoodToKnow, WhitePage } from "./parts"

export const title = "Comparison with patient baseline"

// Figma 915:12145: Doctor view, this week against the patient's normal. HRV
// slightly low, resting heart rate and sleep the same.

export default function ComparisonWithPatientBaseline() {
  return (
    <WhitePage title="Against baseline" lead="This week vs their normal" back={false}>
      <ChipList
        rows={[
          { label: "HRV", value: "48 vs 52 ms", status: "Slightly low", warning: true },
          { label: "Resting heart rate", value: "58 vs 58 bpm", status: "Same" },
          { label: "Sleep", value: "7.2 vs 7.0 h", status: "Same" },
        ]}
      />
      <GoodToKnow>Placeholder content for design review. Values are examples.</GoodToKnow>
    </WhitePage>
  )
}
