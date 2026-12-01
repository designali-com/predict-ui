import { Droplet } from "lucide-react"

import { CentredState, WhitePage } from "./parts"

export const title = "Predict White / Home: still at the lab"

// Figma 903:5985: Home while the blood sample is at the lab: a drop in a
// lavender disc, "Still at the lab", usually 48 hours, the dock on Home.
export default function PredictWhiteHomeStillAtTheLab() {
  return (
    <WhitePage back={false} dock="home">
      <CentredState
        icon={<Droplet strokeWidth={1.5} />}
        title="Still at the lab"
        text="Your sample is being analysed. Usually 48 hours."
      />
    </WhitePage>
  )
}
