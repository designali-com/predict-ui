import { Heart } from "lucide-react"

import { DesktopPage, GoodToKnow, RowsCard } from "./parts"

export const title = "Twin / One body system"

// Figma 903:11253: desktop body system detail, Heart and vessels with its 6 markers listed (LDL, HDL, triglycerides, hs-CRP).
export default function TwinOneBodySystem() {
  return (
    <DesktopPage title="Heart and vessels" lead="6 markers" aside={<GoodToKnow />}>
      <RowsCard
        rows={[
          { icon: <Heart />, title: "LDL cholesterol", meta: "102 mg/dL" },
          { icon: <Heart />, title: "HDL cholesterol", meta: "54 mg/dL" },
          { icon: <Heart />, title: "Triglycerides", meta: "118 mg/dL" },
          { icon: <Heart />, title: "hs-CRP", meta: "0.8 mg/L" },
        ]}
      />
    </DesktopPage>
  )
}
