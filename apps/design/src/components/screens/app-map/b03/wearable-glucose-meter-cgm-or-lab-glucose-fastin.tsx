import { GlucoseList, GlucosePage, GoodToKnow } from "./parts"

export const title = "Wearable: Glucose / Meter, CGM or lab glucose (fasting, 1 h, 2 h, other)"

// Figma 915:6715: Glucose by timing, readings from a meter, CGM or lab sorted by
// when they were taken (fasting, 1 h, 2 h, other).
export default function GlucoseByTiming() {
  return (
    <GlucosePage title="Glucose by timing" lead="Meter, CGM or lab">
      <GlucoseList
        readings={[
          { label: "Fasting", value: "92 mg/dL" },
          { label: "1 h", value: "128 mg/dL" },
          { label: "2 h", value: "110 mg/dL" },
          { label: "Other", value: "99 mg/dL" },
        ]}
      />
      <GoodToKnow radius="lg" glow>
        Placeholder content for design review. Values are examples.
      </GoodToKnow>
    </GlucosePage>
  )
}
