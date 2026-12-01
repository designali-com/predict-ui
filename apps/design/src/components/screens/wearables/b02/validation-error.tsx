import { BloodPressureForm, MetricPage } from "./parts"

export const title = "Validation error"

// Figma 1278:53858: Add blood pressure with the numbers swapped (80 over 120):
// both fields outlined and a note to check the order.

export default function ValidationError() {
  return (
    <MetricPage tabs={false} top={143}>
      <BloodPressureForm swapped />
    </MetricPage>
  )
}
