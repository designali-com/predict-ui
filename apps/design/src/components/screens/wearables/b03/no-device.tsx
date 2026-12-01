import { Moon } from "lucide-react"

import { DeviceStatePage } from "./parts"

export const title = "No device"

// Figma 1278:55229: no device connected, and none is needed: blood pressure,
// glucose and weight can be typed in. Connect a device or Add a reading.

export default function NoDevice() {
  return (
    <DeviceStatePage
      top={225}
      width={270}
      icon={<Moon strokeWidth={1.5} />}
      title="No device connected"
      text="No part of Predict needs a band. You can type blood pressure, glucose and weight yourself."
      primary="Connect a device"
      secondary="Add a reading"
    />
  )
}
