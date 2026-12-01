import { Gauge, Plus, Shield } from "lucide-react"

import { DesktopPage, GoodToKnow, RowsCard, rowIcon } from "./parts"

export const title = "Wearable: Shared / Fallback suggestions"

// Figma 903:22073: other ways to measure when data is missing on desktop, a home scale, a reading by hand or a clinic analyser.
export default function WearableSharedFallbackSuggestions() {
  return (
    <DesktopPage title="Other ways to measure" lead="When data is missing" aside={<GoodToKnow />}>
      <RowsCard
        rows={[
          { icon: rowIcon(Gauge), title: "Use a home scale", meta: "Body fat" },
          { icon: rowIcon(Plus), title: "Add a reading", meta: "By hand" },
          { icon: rowIcon(Shield), title: "Visit a clinic", meta: "Analyser" },
        ]}
      />
    </DesktopPage>
  )
}
