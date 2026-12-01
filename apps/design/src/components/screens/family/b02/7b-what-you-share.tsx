"use client"

import * as React from "react"

import { FamilyRow, ShareStrip, ShareSwitch } from "@workspace/ui/predict/app/family"

import { Screen } from "../../screen"
import { FamilyCard, FamilyCardText, FamilyCardTitle, FamilyPage } from "./parts"

export const title = "7b What you share"

const SHARED = [
  "Mood",
  "Steps and activity",
  "Sleep",
  "Heart and vitals",
  "Visits",
  "Medicines",
  "Scores",
  "Blood results",
]

// Figma 976:8052: what Rohan shares with Meera, eight switches that all start off; the strip says what Meera sees.
export default function WhatYouShare() {
  const [on, setOn] = React.useState<string[]>([])
  const strip =
    on.length === 0 ? "Meera sees nothing" : `Meera sees ${on.length} ${on.length === 1 ? "thing" : "things"}`

  return (
    <Screen>
      <FamilyPage strip={<ShareStrip>{strip}</ShareStrip>}>
        <FamilyCard className="gap-1.5">
          <FamilyCardTitle>What you share with Meera</FamilyCardTitle>
          <FamilyCardText>Every switch starts off.</FamilyCardText>
          {SHARED.map((label) => (
            <ShareSwitch
              key={label}
              label={label}
              checked={on.includes(label)}
              onCheckedChange={(checked) =>
                setOn((current) => (checked ? [...current, label] : current.filter((item) => item !== label)))
              }
            />
          ))}
        </FamilyCard>
        <FamilyCard>
          <div role="list" className="flex w-full flex-col gap-3">
            <FamilyRow title="See what Meera sees" className="h-12" />
            <FamilyRow title="All your sharing, in You" className="h-12" />
            <FamilyRow title="Leave this family" className="h-12" />
          </div>
        </FamilyCard>
      </FamilyPage>
    </Screen>
  )
}
