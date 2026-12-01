import { WatchIcon } from "lucide-react"
import { PredictButton } from "@workspace/ui/predict/app"

import { StateBody } from "../b02/parts"
import { WhitePage } from "./parts"

export const title = "Home: not synced"

// Figma 915:5423: Home when the watch has not sent data since yesterday, with
// "Sync now"; the five-icon dock with Home selected.
export default function HomeNotSynced() {
  return (
    <WhitePage>
      <StateBody
        className="-mx-2.5 -mt-12 w-[402px]"
        icon={<WatchIcon />}
        title="Not synced"
        text="Your watch has not sent data since yesterday."
      >
        <PredictButton block>Sync now</PredictButton>
      </StateBody>
    </WhitePage>
  )
}
