import { Shield } from "lucide-react"

import { DeviceStatePage } from "./parts"

export const title = "Under 18"

// Figma 1278:55372: connecting a device when under 18: a parent or guardian
// with their own account has to agree first.

export default function Under18() {
  return (
    <DeviceStatePage
      top={193}
      width={282}
      icon={<Shield strokeWidth={1.5} />}
      title="A guardian has to agree"
      text="A parent or guardian with their own account has to agree before Predict can take your readings."
      primary="Open Parent or guardian"
      secondary="Not now"
    />
  )
}
