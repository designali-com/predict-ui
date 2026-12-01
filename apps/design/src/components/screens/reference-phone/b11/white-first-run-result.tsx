import { ReadingPage } from "./parts"

export const title = "White: First run / Result"

// Figma 903:6685: Vitamin D, 31 ng/mL, within range. Its 14-day line, then
// Low 20, High 50, Last Jan, and a Good to know note.
export default function WhiteFirstRunResult() {
  return (
    <ReadingPage
      title="Vitamin D"
      value="31"
      unit="ng/mL"
      status="Within range"
      points={[14.6, 87.9, 52.9, 112, 8, 56.2, 107.6, 61.6, 73.7, 75.9, 45.2, 101.1, 16.8, 97.8]}
      stats={[
        { label: "Low", value: "20" },
        { label: "High", value: "50" },
        { label: "Last", value: "Jan" },
      ]}
      note="Placeholder values for design review."
    />
  )
}
