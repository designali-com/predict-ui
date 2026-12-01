import { Sparkle } from "lucide-react"

import { StatePage } from "./parts"

export const title = "Wearable: Shared / State: young baseline"

// Figma 903:21795: young baseline, a sparkle in a lavender disc, "Still learning" after only 6 nights, and Got it.
export default function WearableSharedStateYoungBaseline() {
  return <StatePage icon={<Sparkle strokeWidth={1.25} />} title="Still learning" text="Only 6 nights so far. Ranges will tighten." action="Got it" />
}
