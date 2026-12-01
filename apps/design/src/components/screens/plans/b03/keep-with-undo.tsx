"use client"

import * as React from "react"

import { ListGroup, ListRow } from "@workspace/ui/predict/app/list-row"
import { IconTile } from "@workspace/ui/predict/app/person-avatar"
import {
  PlanCalendarIcon,
  PlanCutleryIcon,
  PlanHeader,
  PlanHeaderAction,
  PlanPersonIcon,
  PlanPillIcon,
  PlanPulseIcon,
  PlanShieldIcon,
  PlanSparkIcon,
  PlanTile,
  PlanTileEyebrow,
  PlanTileText,
  PlanTileTitle,
} from "@workspace/ui/predict/app/plans"
import { PredictButton } from "@workspace/ui/predict/app/predict-button"

import { HomeCard, HomePage, UndoToast } from "./parts"

export const title = "Keep, with Undo"

// Figma 1280:60615: the Plans list after the Magnesium trial was kept and
// closed, with the "Trial closed / Magnesium stays on your list" toast and Undo.

const PLANS = [
  { icon: <PlanPersonIcon />, title: "Ask Dr. Mehta about LDL", description: "Thu 3 Dec. From your 12 Nov report" },
  { icon: <PlanCalendarIcon />, title: "Retest Vitamin D", description: "Reminder, your 12 Nov report", meta: "March" },
  { icon: <PlanCutleryIcon />, title: "Nutrition", description: "Predict’s draft, from your profile", meta: "Day 4" },
  { icon: <PlanPulseIcon />, title: "Exercise programme", description: "From your clinic", meta: "2 of 3 done" },
  { icon: <PlanPillIcon />, title: "GLP-1 support", description: "You started it. Check-in Sunday", meta: "Week 2" },
  { icon: <PlanPillIcon />, title: "Vitamin D", description: "Prescribed by Dr. Mehta", meta: "Sun 29 Nov" },
]

export default function KeepWithUndo() {
  const [toast, setToast] = React.useState(true)

  return (
    <HomePage>
      <HomeCard aria-label="Plans" className="gap-[19px]">
        <PlanHeader
          title="Plans"
          description="4 plans, 2 due today"
          action={<PlanHeaderAction>Add a plan</PlanHeaderAction>}
          className="h-[42px]"
        />
        <PlanTile padding="lg">
          <PlanTileEyebrow>Due now</PlanTileEyebrow>
          <PlanTileTitle>Lunch</PlanTileTitle>
          <PlanTileText>Your usual: dal, rice, curd. About 24 g protein.</PlanTileText>
          <PredictButton block>Log my usual lunch</PredictButton>
        </PlanTile>
        <ListGroup className="gap-2.5">
          {PLANS.map((plan) => (
            <ListRow
              key={plan.title}
              className="py-1"
              leading={<IconTile>{plan.icon}</IconTile>}
              title={plan.title}
              description={plan.description}
              meta={plan.meta}
            />
          ))}
          <ListRow
            static
            className="py-1"
            leading={
              <IconTile>
                <PlanSparkIcon />
              </IconTile>
            }
            title="Magnesium trial"
            description="You started it. Day 12 of 28"
            trailing={
              <PredictButton variant="accent" size="md" className="text-sm font-medium">
                Mark taken
              </PredictButton>
            }
          />
          <ListRow
            className="py-1"
            leading={
              <IconTile>
                <PlanShieldIcon />
              </IconTile>
            }
            title="Modes"
            description="You set it"
            meta="Steady"
          />
        </ListGroup>
      </HomeCard>
      {toast ? (
        <UndoToast
          className="absolute top-[682px] left-6 z-30"
          title="Trial closed"
          description="Magnesium stays on your list"
          onUndo={() => setToast(false)}
        />
      ) : null}
    </HomePage>
  )
}
