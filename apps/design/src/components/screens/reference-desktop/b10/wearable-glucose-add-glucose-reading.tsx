import { Actions, DesktopPage, GoodToKnow, TintField } from "./parts"

export const title = "Wearable: Glucose / Add glucose reading"

// Figma 903:20679: adding a glucose reading by hand on desktop, value 96 mg/dL, timing (fasting), source (meter) and Save reading.
export default function WearableGlucoseAddGlucoseReading() {
  return (
    <DesktopPage title="Add glucose" lead="Add a reading by hand." aside={<GoodToKnow />}>
      <TintField label="Value" defaultValue="96 mg/dL" />
      <TintField label="Timing" defaultValue="Fasting" />
      <TintField label="Source" defaultValue="Meter" />
      <Actions primary="Save reading" />
    </DesktopPage>
  )
}
