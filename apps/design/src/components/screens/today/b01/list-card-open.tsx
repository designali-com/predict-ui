"use client"

import * as React from "react"
import { Activity, Check, Heart, Sparkles, UserRound } from "lucide-react"

import { PredictButton, VioletBackdrop } from "@workspace/ui/predict/app"

import { Screen } from "../../screen"
import { AgeChips, BodyCard, TodayDock, TodayHero } from "./parts"

export const title = "List card open"

// Figma 1104:10167: the everything menu open from the dock. A glass card over
// the body lists Family, AI, Plans, Care and Metrics.

const items = [
  { label: "Family", Icon: UserRound },
  { label: "AI", Icon: Sparkles },
  { label: "Plans", Icon: Check },
  { label: "Care", Icon: Heart },
  { label: "Metrics", Icon: Activity },
]

export default function ListCardOpen() {
  const [open, setOpen] = React.useState(true)
  return (
    <Screen>
      <VioletBackdrop />
      <TodayHero />
      <AgeChips />
      {open ? (
        <BodyCard role="menu" aria-label="Everything" className="top-[472px] gap-3 p-3">
          {items.map(({ label, Icon }) => (
            <PredictButton
              key={label}
              role="menuitem"
              variant="on-dark"
              size="lg"
              block
              className="justify-start gap-2.5 border-white/22 pr-[18px] pl-3.5 text-[15px]"
            >
              <Icon strokeWidth={1.5} />
              {label}
            </PredictButton>
          ))}
        </BodyCard>
      ) : null}
      <TodayDock menuOpen={open} onMenu={() => setOpen((o) => !o)} />
    </Screen>
  )
}
