import { PredictButton } from "@workspace/ui/predict/app"

import { Screen } from "../../screen"
import { CentredHero, ProgressRing, TwinPage } from "./parts"

export const title = "Reading your report"

// Figma 1211:10330: the report being read, 3 of 4 pages on a ring. It can be
// closed: the report waits in Reports until it is checked.
export default function ReadingYourReport() {
  return (
    <Screen>
      <TwinPage statusBar contentClassName="gap-4 pt-[98px]">
        <CentredHero
          visual={<ProgressRing value={3} max={4} label="pages read" />}
          title="Reading your report"
          lines={["You can close this. It waits in Reports", "until you check it."]}
        />
        <PredictButton variant="accent" className="w-[308px] text-base">
          Back to Reports
        </PredictButton>
      </TwinPage>
    </Screen>
  )
}
