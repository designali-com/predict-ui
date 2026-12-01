import { FamilyPage, SwitchesCard } from "./parts"

export const title = "iPhone 18 Pro - 207"

// Figma 927:2022: Your consent on Twin ("Change any time."): Share with doctor
// and Research use on, Wearable data off. Back header and the dock with the menu open.
export default function IPhone18Pro207() {
  return (
    <FamilyPage>
      <SwitchesCard
        title="Your consent"
        detail="Change any time."
        rows={[{ label: "Share with doctor", on: true }, { label: "Research use", on: true }, { label: "Wearable data" }]}
      />
    </FamilyPage>
  )
}
