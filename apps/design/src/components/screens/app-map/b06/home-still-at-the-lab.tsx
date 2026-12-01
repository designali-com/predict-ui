import { DropletIcon } from "lucide-react"

import { StateBody } from "../b02/parts"
import { WhitePage } from "./parts"

export const title = "Home: still at the lab"

// Figma 915:5162: Home while the blood sample is at the lab: a droplet, "Still
// at the lab", usually 48 hours; the five-icon dock with Home selected.
export default function HomeStillAtTheLab() {
  return (
    <WhitePage>
      <StateBody
        className="-mx-2.5 -mt-12 w-[402px]"
        icon={<DropletIcon />}
        title="Still at the lab"
        text="Your sample is being analysed. Usually 48 hours."
      >
        {null}
      </StateBody>
    </WhitePage>
  )
}
