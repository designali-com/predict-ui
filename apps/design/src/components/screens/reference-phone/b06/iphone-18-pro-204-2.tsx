import { BellIcon, LockIcon, ShieldIcon, WatchIcon } from "lucide-react"

import { CardRows, FamilyCard, FamilyPage } from "./parts"

export const title = "iPhone 18 Pro - 204"

// Figma 927:1592: on Twin, the You card for Shivam: Devices (2 connected),
// Notifications (On), Consent (Review) and the Access log (View).

export default function IPhone18Pro204() {
  return (
    <FamilyPage>
      <FamilyCard title="You" detail="Shivam" className="gap-5">
        <CardRows
          rows={[
            { icon: <WatchIcon strokeWidth={1.75} />, title: "Devices", meta: "2 connected" },
            { icon: <BellIcon strokeWidth={1.75} />, title: "Notifications", meta: "On" },
            { icon: <ShieldIcon strokeWidth={1.75} />, title: "Consent", meta: "Review" },
            { icon: <LockIcon strokeWidth={1.75} />, title: "Access log", meta: "View" },
          ]}
        />
      </FamilyCard>
    </FamilyPage>
  )
}
