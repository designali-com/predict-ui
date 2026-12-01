import { Camera, Droplet, Heart } from "lucide-react"

import { GoodToKnow, MeasureList, WhitePage } from "./parts"

export const title = "Quick log / Shortcuts"

// Figma 903:5502: Quick log shortcuts. Log water (1 tap), Log meal (Camera),
// Log mood (1 tap) in a lavender list, then "Good to know".
export default function QuickLogShortcuts() {
  return (
    <WhitePage title="Shortcuts" lead="Quick actions">
      <MeasureList
        rows={[
          { icon: <Droplet strokeWidth={1.75} />, title: "Log water", meta: "1 tap" },
          { icon: <Camera strokeWidth={1.75} />, title: "Log meal", meta: "Camera" },
          { icon: <Heart strokeWidth={1.75} />, title: "Log mood", meta: "1 tap" },
        ]}
      />
      <GoodToKnow>Placeholder content for design review. Values are examples.</GoodToKnow>
    </WhitePage>
  )
}
