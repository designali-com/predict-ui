import { StatusBar, VioletBackdrop } from "@workspace/ui/predict/app"

import { Screen } from "../../screen"
import { GoodToKnow, LavenderCard } from "../b01/parts"
import { ScoreRing } from "../b02/parts"
import { StatusChip } from "../b04/parts"
import { WhiteDock } from "./parts"

export const title = "Predict White / Home: wearable ready"

// Figma 915:5312: Predict White Home with a wearable connected: the Form ring
// at 76 marked Ready, a Good to know note, and the five-tab dock with Home selected.

export default function PredictWhiteHomeWearableReady() {
  return (
    <Screen>
      <VioletBackdrop variant="fade" fadeHeight={114} />
      <StatusBar />
      <div className="absolute inset-0 overflow-y-auto [scrollbar-width:none]">
        <div className="flex flex-col items-start gap-4 px-2.5 pt-12 pb-[100px]">
          <h1 className="w-full text-[30px] leading-9 font-medium text-foreground">Home</h1>
          <p className="w-full text-[15px] leading-[21px] text-subtle">Wearable connected</p>
          <LavenderCard padding="lg" className="items-center gap-3">
            <ScoreRing value="76" unit="Form" fraction={0.76} stroke={16} />
            <StatusChip>Ready</StatusChip>
          </LavenderCard>
          <GoodToKnow>Placeholder values for design review.</GoodToKnow>
        </div>
      </div>
      <WhiteDock />
    </Screen>
  )
}
