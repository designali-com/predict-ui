import { Actions, DesktopPage, GoodToKnow, TintField } from "./parts"

export const title = "Wearable: Temperature / Add temperature reading"

// Figma 903:19093: adding a temperature by hand on desktop, value 36.8 C, where (mouth), time (now) and Save reading.
export default function WearableTemperatureAddTemperatureReading() {
  return (
    <DesktopPage title="Add temperature" lead="Add a reading by hand." aside={<GoodToKnow />}>
      <TintField label="Value" defaultValue="36.8 C" />
      <TintField label="Where" defaultValue="Mouth" />
      <TintField label="Time" defaultValue="Now" />
      <Actions primary="Save reading" />
    </DesktopPage>
  )
}
