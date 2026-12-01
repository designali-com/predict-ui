import { Watch, Weight } from "lucide-react"

import { DesktopShell, ListCard, PageHeading, TwoColumn } from "./parts"

export const title = "Care and You / Devices"

// Figma 903:13520: connected devices (Apple Watch, home scale), both synced.
export default function CareAndYouDevices() {
  return (
    <DesktopShell>
      <PageHeading title="Devices" lead="Connected" />
      <TwoColumn>
        <ListCard
          items={[
            { icon: <Watch />, title: "Apple Watch", meta: "Synced" },
            { icon: <Weight />, title: "Home scale", meta: "Synced" },
          ]}
        />
      </TwoColumn>
    </DesktopShell>
  )
}
