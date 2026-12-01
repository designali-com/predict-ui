import { ReadingPage } from "./parts"

export const title = "Wearable: Temperature / Skin temperature deviation"

// Figma 903:7342: Skin deviation, +0.2 C, in your usual range. The last 14
// days as a line, then Low -0.3, Average +0.2, High +0.6, and a note.
export default function SkinTemperatureDeviation() {
  return (
    <ReadingPage
      title="Skin deviation"
      value="+0.2"
      unit="C"
      status="In your usual range"
      points={[81.2, 52.6, 91.8, 8, 91.8, 21.8, 72.7, 10.1, 79.1, 112, 54.7, 10.1, 50.4, 85.5]}
      stats={[
        { label: "Low", value: "-0.3" },
        { label: "Average", value: "+0.2" },
        { label: "High", value: "+0.6" },
      ]}
      note="Placeholder values for design review. Not clinically reviewed."
    />
  )
}
