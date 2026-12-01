import { Moon } from "lucide-react"

import { StatePage } from "./parts"

export const title = "Wearable: Shared / State: no value"

// Figma 903:21750: empty state, a moon in a lavender disc, "No value yet", one more night of data needed, and Sync now.
export default function WearableSharedStateNoValue() {
  return <StatePage icon={<Moon strokeWidth={1.25} />} title="No value yet" text="We need one more night of data." action="Sync now" />
}
