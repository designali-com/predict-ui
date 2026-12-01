import { PredictButton } from "@workspace/ui/predict/app/predict-button"

import { CardHead, GoodToKnow, PanelScene, SheetOption, TwinCard } from "./parts"

export const title = "iPhone 18 Pro - 189"

// Figma 903:4213: the "Predict +" supplement card with the menu open: daily
// serving, who makes it, "Not a medicine", a note, and "Start a trial".
export default function IPhone18Pro189() {
  return (
    <PanelScene dock="menu">
      <TwinCard className="absolute top-[157px] left-1/2 -translate-x-1/2 gap-6 px-[23px]">
        <CardHead title="Predict +" detail="Muscle-nutrition supplement." />
        <div className="flex w-full flex-col gap-2.5">
          <SheetOption title="Daily serving" text="One scoop with water." />
          <SheetOption title="Made by" text="A contract manufacturer." />
          <SheetOption title="Not a medicine" text="Ask your doctor first." />
          <GoodToKnow>Placeholder content for design review. Values are examples.</GoodToKnow>
        </div>
        <PredictButton block>Start a trial</PredictButton>
      </TwinCard>
    </PanelScene>
  )
}
