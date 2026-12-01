import { Gauge } from "lucide-react"

import { DeviceStatePage } from "./parts"

export const title = "Not installed (Android)"

// Figma 1278:55165: on Android without Health Connect: "Health Connect is
// missing", Install Health Connect or Not now.

export default function NotInstalledAndroid() {
  return (
    <DeviceStatePage
      top={203}
      width={258}
      icon={<Gauge strokeWidth={1.5} />}
      title="Health Connect is missing"
      text="Predict reads your watch through Health Connect on this phone. Install it, then come back here."
      primary="Install Health Connect"
      secondary="Not now"
    />
  )
}
