import { UserRound } from "lucide-react"

import { CardRows, FamilyCard, FamilyPage } from "./parts"

export const title = "iPhone 18 Pro - 199"

// Figma 927:978: on Twin, the Care team card: your doctors, Dr. Mehta
// (Physician) and Dr. Rao (Nutrition), each opening their page.

export default function IPhone18Pro199() {
  return (
    <FamilyPage>
      <FamilyCard title="Care team" detail="Your doctors" className="gap-6">
        <CardRows
          rows={[
            { icon: <UserRound strokeWidth={1.75} />, title: "Dr. Mehta", meta: "Physician" },
            { icon: <UserRound strokeWidth={1.75} />, title: "Dr. Rao", meta: "Nutrition" },
          ]}
        />
      </FamilyCard>
    </FamilyPage>
  )
}
