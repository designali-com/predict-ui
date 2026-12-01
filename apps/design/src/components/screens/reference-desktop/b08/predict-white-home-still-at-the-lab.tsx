import { Droplet } from "lucide-react"

import { NoticePage } from "./parts"

export const title = "Predict White / Home: still at the lab"

// Figma 903:16266: home on desktop while the blood sample is analysed, "Still at the lab", about 48 hours, with the dock.
export default function PredictWhiteHomeStillAtTheLab() {
  return (
    <NoticePage
      icon={<Droplet />}
      title="Still at the lab"
      text="Your sample is being analysed. Usually 48 hours."
      spacer={60}
      dock="today"
    />
  )
}
