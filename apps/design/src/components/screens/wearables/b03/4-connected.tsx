import { Sparkle } from "lucide-react"

import { DeviceStatePage } from "./parts"

export const title = "4 Connected"

// Figma 1278:55053: step 4: Apple Watch is connected. Steps count from today,
// about 14 nights of wear teach Predict your usual.

export default function Connected() {
  return (
    <DeviceStatePage
      top={208}
      width={294}
      icon={<Sparkle strokeWidth={1.5} />}
      title="Apple Watch is connected"
      text="Steps start counting today. Wear it tonight for night 1. About 14 nights of wear teach Predict your usual."
      primary="See all metrics"
      secondary="See your devices"
    />
  )
}
