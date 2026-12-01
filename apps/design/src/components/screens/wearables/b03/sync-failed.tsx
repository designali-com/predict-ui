import { Gauge } from "lucide-react"

import { DeviceStatePage } from "./parts"

export const title = "Sync failed"

// Figma 1278:55197: the sync could not reach the server; readings stay in
// Apple Health and Predict retries on its own. Try again or See your devices.

export default function SyncFailed() {
  return (
    <DeviceStatePage
      top={213}
      width={256}
      icon={<Gauge strokeWidth={1.5} />}
      title="Sync did not finish"
      text="Predict could not reach the server. Your readings are still in Apple Health. Predict will try again on its own."
      primary="Try again"
      secondary="See your devices"
    />
  )
}
