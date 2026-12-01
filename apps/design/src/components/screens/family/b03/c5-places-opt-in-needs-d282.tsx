"use client"

import * as React from "react"

import { PredictButton, ShareSwitch } from "@workspace/ui/predict/app"

import { FamilyScreen, FamilyTopBar } from "../b01/parts"
import { ChallengeCard, GoalRing, MemberProgress } from "./parts"

export const title = "C5 Places, opt in (needs D282)"

// Figma 1248:56112: places in the Family ring, opted in. Day 5, Rohan at 75%
// of his own goal, Show places on (1 Meera, 2 You), the others taking part and
// Start another week. Turning places off hides the order.
export default function PlacesOptIn() {
  const [places, setPlaces] = React.useState(true)
  return (
    <FamilyScreen>
      <FamilyTopBar />
      <ChallengeCard title="Family ring" lead="Day 5 of 7. Percent of each person’s own goal.">
        <GoalRing value="75%" label="you" progress={75} />
        <ShareSwitch label="Show places" checked={places} onCheckedChange={setPlaces} />
        <div role="list" aria-label="Family" className="flex flex-col gap-3">
          <MemberProgress name="Meera" rank={places ? 1 : undefined} value={80} />
          <MemberProgress name="You" rank={places ? 2 : undefined} value={75} />
          <MemberProgress name="Priya" status="Taking part" />
          <MemberProgress name="Suresh" status="Taking part" />
        </div>
        <PredictButton block>Start another week</PredictButton>
      </ChallengeCard>
    </FamilyScreen>
  )
}
