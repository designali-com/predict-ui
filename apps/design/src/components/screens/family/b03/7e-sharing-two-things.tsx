"use client"

import * as React from "react"

import { PredictButton, ShareSwitch } from "@workspace/ui/predict/app"

import { FamilyCard, FamilyCardText, FamilyCardTitle, FamilyScreen, FamilyTopBar } from "../b01/parts"

export const title = "7e Sharing two things"

const SHARES = ["Mood", "Steps and activity", "Sleep", "Heart and vitals", "Visits", "Medicines", "Scores", "Blood results"]

function seenBy(count: number) {
  if (count === 0) return "Meera sees nothing"
  if (count === 1) return "Meera sees 1 thing"
  return `Meera sees ${count} things`
}

// Figma 1248:56378: what Rohan shares with Meera. Mood and Steps and
// activity on, the other six off ("2 of 8 on."), Stop sharing with Meera and
// Leave this family.
export default function SharingTwoThings() {
  const [on, setOn] = React.useState<string[]>(["Mood", "Steps and activity"])
  return (
    <FamilyScreen>
      <FamilyTopBar strip={seenBy(on.length)} />
      <FamilyCard className="top-[149px] gap-2">
        <FamilyCardTitle>What you share with Meera</FamilyCardTitle>
        <FamilyCardText>{`${on.length} of ${SHARES.length} on.`}</FamilyCardText>
        <div>
          {SHARES.map((label) => (
            <ShareSwitch
              key={label}
              label={label}
              className="h-[42px]"
              checked={on.includes(label)}
              onCheckedChange={(checked) =>
                setOn((list) =>
                  checked ? SHARES.filter((s) => s === label || list.includes(s)) : list.filter((s) => s !== label)
                )
              }
            />
          ))}
        </div>
        <PredictButton variant="accent" block className="text-[15px] leading-5" onClick={() => setOn([])}>
          Stop sharing with Meera
        </PredictButton>
        <PredictButton variant="accent" block className="text-[15px] leading-5">
          Leave this family
        </PredictButton>
      </FamilyCard>
    </FamilyScreen>
  )
}
