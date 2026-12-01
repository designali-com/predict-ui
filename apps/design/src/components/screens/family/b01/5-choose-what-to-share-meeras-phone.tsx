"use client"

import * as React from "react"

import { PredictButton, ShareSwitch } from "@workspace/ui/predict/app"

import { FamilyCard, FamilyCardTitle, FamilyScreen, FamilyTopBar } from "./parts"

export const title = "5 Choose what to share (Meera’s phone)"

const SHARES = [
  "Mood",
  "Steps and activity",
  "Sleep",
  "Heart and vitals",
  "Visits",
  "Medicines",
  "Scores",
  "Blood results",
]

/** "Rohan sees nothing yet", "Rohan sees mood", "Rohan sees 2 things". */
function seenBy(on: string[]) {
  if (on.length === 0) return "Rohan sees nothing yet"
  if (on.length === 1) return `Rohan sees ${on[0]!.toLowerCase()}`
  return `Rohan sees ${on.length} things`
}

// Figma 976:5498: Meera picks what Rohan can see. Eight switches, all off, the
// strip that says what Rohan sees, What each switch shares and Join.
export default function ChooseWhatToShare() {
  const [on, setOn] = React.useState<string[]>([])
  return (
    <FamilyScreen>
      <FamilyTopBar owner="meera" strip={seenBy(on)} />
      <FamilyCard className="top-[139px] gap-1.5">
        <FamilyCardTitle>What Rohan can see</FamilyCardTitle>
        {SHARES.map((label) => (
          <ShareSwitch
            key={label}
            label={label}
            checked={on.includes(label)}
            onCheckedChange={(checked) =>
              setOn((list) => (checked ? SHARES.filter((s) => s === label || list.includes(s)) : list.filter((s) => s !== label)))
            }
          />
        ))}
      </FamilyCard>
      <div className="absolute top-[642px] left-7 z-10 flex w-[346px] flex-col gap-3">
        <PredictButton variant="accent" block className="text-[15px] leading-5">
          What each switch shares
        </PredictButton>
        <PredictButton block>Join</PredictButton>
      </div>
    </FamilyScreen>
  )
}
