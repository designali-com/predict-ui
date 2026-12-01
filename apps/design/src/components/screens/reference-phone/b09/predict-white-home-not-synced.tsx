import { Watch } from "lucide-react"
import { PredictButton } from "@workspace/ui/predict/app"

import { CentredState, WhitePage } from "./parts"

export const title = "Predict White / Home: not synced"

// Figma 903:6154: Home when the watch has not synced since yesterday: a watch
// in a lavender disc, "Not synced", Sync now, the dock on Home.
export default function PredictWhiteHomeNotSynced() {
  return (
    <WhitePage back={false} dock="home">
      <CentredState
        icon={<Watch strokeWidth={1.5} />}
        title="Not synced"
        text="Your watch has not sent data since yesterday."
      />
      <PredictButton block>Sync now</PredictButton>
    </WhitePage>
  )
}
