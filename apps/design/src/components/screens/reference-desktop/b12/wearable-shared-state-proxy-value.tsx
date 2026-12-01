import { Gauge } from "lucide-react"

import { StatePage } from "./parts"

export const title = "Wearable: Shared / State: proxy value"

// Figma 903:21840: proxy value, a gauge in a lavender disc, "Estimated value" from other readings, and Why?
export default function WearableSharedStateProxyValue() {
  return <StatePage icon={<Gauge strokeWidth={1.25} />} title="Estimated value" text="This is estimated from your other readings." action="Why?" />
}
