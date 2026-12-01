import { FamilyCard, FamilyPage, ShareList } from "./parts"

export const title = "iPhone 18 Pro - 197"

// Figma 917:1398: quiet hours, pausing alerts about Mum: Night alerts and
// Weekend alerts, both on.

export default function IPhone18Pro197() {
  return (
    <FamilyPage>
      <FamilyCard title="Quiet hours" detail="Pause alerts about Mum.">
        <ShareList
          label="Quiet hours"
          rows={[
            { label: "Night alerts", on: true },
            { label: "Weekend alerts", on: true },
          ]}
        />
      </FamilyCard>
    </FamilyPage>
  )
}
