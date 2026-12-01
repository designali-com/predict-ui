import { Download } from "lucide-react"

import { PredictButton, SettingsState } from "./parts"

export const title = "iPhone 18 Pro - 209"

// Figma 927:2191: Export your data on Twin. The lavender download disc, "We email
// a file within a day." and Request export, under the back header, over the dock.
export default function IPhone18Pro209() {
  return (
    <SettingsState
      top={273}
      icon={<Download strokeWidth={1.5} />}
      title="Export your data"
      text="We email a file within a day."
    >
      <PredictButton className="w-[278px]">Request export</PredictButton>
    </SettingsState>
  )
}
