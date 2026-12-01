import { Watch } from "lucide-react"

import { Actions, NoticePage } from "./parts"

export const title = "Predict White / Home: not synced"

// Figma 903:16595: home on desktop when the watch stopped syncing, "Not synced" since yesterday, Sync now and the dock.
export default function PredictWhiteHomeNotSynced() {
  return (
    <NoticePage
      icon={<Watch />}
      title="Not synced"
      text="Your watch has not sent data since yesterday."
      spacer={60}
      actions={<Actions primary="Sync now" />}
      dock="today"
    />
  )
}
