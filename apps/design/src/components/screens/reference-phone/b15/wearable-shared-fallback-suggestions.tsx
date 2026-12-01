import { GaugeIcon, PlusIcon, ShieldIcon } from "lucide-react"

import { GoodToKnow, MeasureList, WhitePage } from "./parts"

export const title = "Wearable: Shared / Fallback suggestions"

// Figma 903:9015: "Other ways to measure" when data is missing. A home scale
// (body fat), a reading by hand, a clinic analyser, and "Good to know".

export default function WearableSharedFallbackSuggestions() {
  return (
    <WhitePage title="Other ways to measure" lead="When data is missing">
      <MeasureList
        rows={[
          { icon: <GaugeIcon />, title: "Use a home scale", meta: "Body fat" },
          { icon: <PlusIcon />, title: "Add a reading", meta: "By hand" },
          { icon: <ShieldIcon />, title: "Visit a clinic", meta: "Analyser" },
        ]}
      />
      <GoodToKnow>Placeholder content for design review. Values are examples.</GoodToKnow>
    </WhitePage>
  )
}
