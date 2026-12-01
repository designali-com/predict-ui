import { FamilyPage, SwitchesCard } from "./parts"

export const title = "iPhone 18 Pro - 206"

// Figma 927:1923: Notifications on Twin ("Choose what to hear about."): Report
// ready and Daily brief on, Offers off. Back header and the dock with the menu open.
export default function IPhone18Pro206() {
  return (
    <FamilyPage>
      <SwitchesCard
        title="Notifications"
        detail="Choose what to hear about."
        rows={[{ label: "Report ready", on: true }, { label: "Daily brief", on: true }, { label: "Offers" }]}
      />
    </FamilyPage>
  )
}
