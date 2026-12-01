import { Gauge, Watch } from "lucide-react"

import { FamilyPage, RowsCard } from "./parts"

export const title = "iPhone 18 Pro - 205"

// Figma 927:1834: Devices on Twin ("Connected"): Apple Watch and the home scale,
// both synced, each opening its page. Back header and the dock with the menu open.
export default function IPhone18Pro205() {
  return (
    <FamilyPage>
      <RowsCard
        title="Devices"
        detail="Connected"
        rows={[
          { title: "Apple Watch", meta: "Synced", Icon: Watch },
          { title: "Home scale", meta: "Synced", Icon: Gauge },
        ]}
      />
    </FamilyPage>
  )
}
