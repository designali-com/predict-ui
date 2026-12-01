import { Watch } from "lucide-react"

import { Actions, DesktopPage, GoodToKnow, RowsCard } from "./parts"

export const title = "Predict White / Connect wearable"

const DEVICES = ["Apple Watch", "Garmin", "Fitbit"]

// Figma 903:16325: optional wearable step on desktop, Apple Watch, Garmin and Fitbit rows, and Skip.
export default function PredictWhiteConnectWearable() {
  return (
    <DesktopPage title="Connect a wearable" lead="Optional." aside={<GoodToKnow />}>
      <RowsCard rows={DEVICES.map((device) => ({ icon: <Watch />, title: device, meta: "" }))} />
      <Actions primary="Skip" />
    </DesktopPage>
  )
}
