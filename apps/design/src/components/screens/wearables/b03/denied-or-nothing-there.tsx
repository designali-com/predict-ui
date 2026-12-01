import { Shield } from "lucide-react"

import { DeviceStatePage } from "./parts"

export const title = "Denied, or nothing there"

// Figma 1278:55133: access was denied, or the watch has written nothing yet:
// "No readings are arriving", Open Settings or Not now.

export default function DeniedOrNothingThere() {
  return (
    <DeviceStatePage
      top={203}
      width={290}
      titleWidth={260}
      icon={<Shield strokeWidth={1.5} />}
      title="No readings are arriving"
      text="Access may be off, or your watch has not written anything yet. Check what Predict may read."
      primary="Open Settings"
      secondary="Not now"
    />
  )
}
