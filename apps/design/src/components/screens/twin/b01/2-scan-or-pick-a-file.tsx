import { ButtonStack, PredictButton } from "@workspace/ui/predict/app"

import { Screen } from "../../screen"
import { ScanHero, TwinPage } from "./parts"

export const title = "2 Scan or pick a file"

// Figma 955:1145: adding a report. A document in a lavender disc, "Scan your
// report", and two ways in: Scan, or Pick a file.
export default function ScanOrPickAFile() {
  return (
    <Screen>
      <TwinPage statusBar contentClassName="gap-4 pt-[108px]">
        <ScanHero />
        <ButtonStack className="w-[294px] gap-4">
          <PredictButton block>Scan</PredictButton>
          <PredictButton variant="accent" block className="text-base">
            Pick a file
          </PredictButton>
        </ButtonStack>
      </TwinPage>
    </Screen>
  )
}
