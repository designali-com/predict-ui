"use client"

import * as React from "react"

import { PredictButton } from "@workspace/ui/predict/app/predict-button"

import { CardHeading, ReportsCard, TwinCard, TwinPage } from "./parts"

export const title = "Declined, report deleted"

// Figma 1211:11948: Reports after a family member declined the report Rohan
// added for them: it left his account, and nothing from it was in his results.
export default function DeclinedReportDeleted() {
  const [open, setOpen] = React.useState(true)
  return (
    <TwinPage statusBar={false}>
      <ReportsCard />
      {open ? (
        <TwinCard role="status">
          <CardHeading title="A report was deleted" line="They declined it, so it left your account." tone="brand" />
          <p className="text-sm leading-[1.25] text-subtle">Nothing from it was in your results, your age or your charts.</p>
          <PredictButton variant="accent" block className="text-base" onClick={() => setOpen(false)}>
            Close
          </PredictButton>
        </TwinCard>
      ) : null}
    </TwinPage>
  )
}
