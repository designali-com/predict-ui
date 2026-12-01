import { BellIcon, LockIcon, ShieldIcon, WatchIcon } from "lucide-react"

import { DesktopDock, DesktopPage, GoodToKnow, RowsCard, SplitLayout } from "./parts"

export const title = "Care and You / You (profile)"

// Figma 903:13424: the "You" profile for Shivam: devices, notifications, consent and access log, with the dock.
export default function CareAndYouYouProfile() {
  return (
    <DesktopPage>
      <SplitLayout
        title="You"
        lead="Shivam"
        side={<GoodToKnow>Placeholder content for design review. Values are examples.</GoodToKnow>}
      >
        <RowsCard
          label="Profile"
          rows={[
            { icon: <WatchIcon />, title: "Devices", meta: "2 connected" },
            { icon: <BellIcon />, title: "Notifications", meta: "On" },
            { icon: <ShieldIcon />, title: "Consent", meta: "Review" },
            { icon: <LockIcon />, title: "Access log", meta: "View" },
          ]}
        />
      </SplitLayout>
      <DesktopDock />
    </DesktopPage>
  )
}
