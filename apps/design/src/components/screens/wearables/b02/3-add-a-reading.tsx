import { BloodPressureForm, MetricPage } from "./parts"

export const title = "3 Add a reading"

// Figma 1278:53479: Add blood pressure by hand: top and bottom numbers in mmHg,
// the time, the cuff it was measured with, and Save reading.

export default function AddAReading() {
  return (
    <MetricPage tabs={false} top={143}>
      <BloodPressureForm />
    </MetricPage>
  )
}
