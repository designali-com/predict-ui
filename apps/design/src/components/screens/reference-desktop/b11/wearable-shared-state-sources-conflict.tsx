import { Shield } from "lucide-react"

import { Actions, NoticePage } from "./parts"

export const title = "Wearable: Shared / State: sources conflict"

// Figma 903:21704: two sources disagree on desktop, watch 58 bpm against scale 61, the watch used; See both or Dismiss.
export default function WearableSharedStateSourcesConflict() {
  return (
    <NoticePage
      icon={<Shield />}
      title="Sources disagree"
      text="Watch says 58 bpm, scale says 61. We used the watch."
      spacer={60}
      actions={<Actions primary="See both" secondary="Dismiss" />}
    />
  )
}
