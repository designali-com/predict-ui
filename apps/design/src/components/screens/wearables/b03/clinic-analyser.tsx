import { CardMethodsApart } from "@workspace/ui/predict/health/card-methods-apart"
import { PredictButton } from "@workspace/ui/predict/app/predict-button"

import { AddMorePage, RisingSheet, SecondaryButton, SheetNote } from "./parts"

export const title = "Clinic analyser"

// Figma 1278:54139: the Clinic analyser sheet over "Add more": the home scale's
// 23 % on its own lane, how a clinic scan gets here, and that it is kept apart.

export default function ClinicAnalyser() {
  return (
    <AddMorePage>
      <RisingSheet top={113} title="Clinic analyser" description="A body composition scan at a clinic.">
        <CardMethodsApart state="home-scale-only" className="max-w-none shrink-0 rounded-[24px]" />
        <SheetNote title="How it gets here">
          Your clinic adds the scan, or you upload the printout. It shows in All metrics after that.
        </SheetNote>
        <SheetNote title="Kept apart">Never mixed with a home scale. They measure in different ways.</SheetNote>
        <PredictButton block>Upload a scan</PredictButton>
        <SecondaryButton>Close</SecondaryButton>
      </RisingSheet>
    </AddMorePage>
  )
}
