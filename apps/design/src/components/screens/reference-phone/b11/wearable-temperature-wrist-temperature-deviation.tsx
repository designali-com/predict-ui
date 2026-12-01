import { ReadingPage } from "./parts"

export const title = "Wearable: Temperature / Wrist temperature deviation"

// Figma 903:7307: Wrist deviation, +0.1 C, in your usual range. The last 14
// days as a line, then Low -0.4, Average +0.1, High +0.5, and a note.
export default function WristTemperatureDeviation() {
  return (
    <ReadingPage
      title="Wrist deviation"
      value="+0.1"
      unit="C"
      status="In your usual range"
      points={[23.3, 56.2, 68.2, 89, 26.6, 8, 34.3, 39.7, 112, 25.5, 72.6, 11.3, 45.2, 78.1]}
      stats={[
        { label: "Low", value: "-0.4" },
        { label: "Average", value: "+0.1" },
        { label: "High", value: "+0.5" },
      ]}
      note="Placeholder values for design review. Not clinically reviewed."
    />
  )
}
