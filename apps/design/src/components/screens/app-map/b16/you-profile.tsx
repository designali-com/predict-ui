import { BellIcon, LockIcon, ShieldIcon, WatchIcon } from "lucide-react"

import { GoodToKnow, MeasureList, WhitePage } from "./parts"

export const title = "You (profile)"

// Figma 915:6118: You, Shivam's profile. Devices (2 connected), notifications
// (on), consent and the access log, "Good to know", and the dock with Ask
// PREDICT selected.

export default function YouProfile() {
  return (
    <WhitePage title="You" lead="Shivam" back={false} dock="ask">
      <MeasureList
        rows={[
          { icon: <WatchIcon />, title: "Devices", meta: "2 connected" },
          { icon: <BellIcon />, title: "Notifications", meta: "On" },
          { icon: <ShieldIcon />, title: "Consent", meta: "Review" },
          { icon: <LockIcon />, title: "Access log", meta: "View" },
        ]}
      />
      <GoodToKnow>Placeholder content for design review. Values are examples.</GoodToKnow>
    </WhitePage>
  )
}
