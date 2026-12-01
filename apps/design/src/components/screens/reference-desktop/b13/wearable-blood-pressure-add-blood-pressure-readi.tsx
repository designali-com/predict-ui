import { Actions, DesktopPage, GoodToKnow, TintField } from "./parts"

export const title = "Wearable: Blood pressure / Add blood pressure reading"

// Figma 903:20272: adding a blood pressure reading by hand on desktop, systolic 120, diastolic 80, time now and Save reading.
export default function WearableBloodPressureAddBloodPressureReading() {
  return (
    <DesktopPage title="Add blood pressure" lead="Add a reading by hand." aside={<GoodToKnow />}>
      <TintField label="Systolic" defaultValue="120" />
      <TintField label="Diastolic" defaultValue="80" />
      <TintField label="Time" defaultValue="Now" />
      <Actions primary="Save reading" />
    </DesktopPage>
  )
}
