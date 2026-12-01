import { FamilyCard, FamilyPage, ShareList } from "./parts"

export const title = "What you share with Mum"

// Figma 917:1254: on the Twin page, what you share with Mum: Score and Sleep
// on, Blood results and Medicines off.

export default function WhatYouShareWithMum() {
  return (
    <FamilyPage>
      <FamilyCard title="What you share" detail="With Mum.">
        <ShareList
          label="What you share with Mum"
          rows={[
            { label: "Score", on: true },
            { label: "Sleep", on: true },
            { label: "Blood results" },
            { label: "Medicines" },
          ]}
        />
      </FamilyCard>
    </FamilyPage>
  )
}
