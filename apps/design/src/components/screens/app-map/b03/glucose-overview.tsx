import { GlucoseList, GlucosePage, GoodToKnow } from "./parts"

export const title = "Glucose overview"

// Figma 915:6617: Glucose, the latest readings (general, fasting, 1 h after a
// meal), each opening its own page. The frame is drawn at 40% opacity in the map.
export default function GlucoseOverview() {
  return (
    <GlucosePage title="Glucose" lead="Latest readings" className="opacity-40">
      <GlucoseList
        readings={[
          { label: "General glucose", value: "96 mg/dL" },
          { label: "Fasting", value: "92 mg/dL" },
          { label: "1 h after meal", value: "128 mg/dL" },
        ]}
      />
      <GoodToKnow radius="lg" glow>
        Placeholder content for design review. Values are examples.
      </GoodToKnow>
    </GlucosePage>
  )
}
