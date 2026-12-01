import { PredictButton } from "@workspace/ui/predict/app/predict-button"

import { PanelScene, SetupDate, SetupSelect } from "./parts"

export const title = "iPhone 18 Pro - 190"

// Figma 903:3631: "Set up your trial" with the menu open: length (28 days), the
// supplement (Vitamin D) and the start date, then "Start trial".
export default function IPhone18Pro190() {
  return (
    <PanelScene dock="menu">
      <h1 className="absolute top-[187px] left-1/2 w-[248px] -translate-x-1/2 text-center text-[40px] leading-[1.1] font-normal text-foreground">
        Set up
        <br />
        your trial
      </h1>
      <p className="absolute top-[287px] left-1/2 w-[313px] -translate-x-1/2 text-center text-base text-foreground">
        We compare before and after.
      </p>
      <div className="absolute top-[375px] left-1/2 flex w-[290px] -translate-x-1/2 flex-col gap-3">
        <SetupSelect label="Trial length" options={["14 days", "28 days", "56 days"]} defaultValue="28 days" />
        <SetupSelect
          label="Supplement"
          options={["Vitamin D", "Omega-3", "Magnesium", "Predict +"]}
          defaultValue="Vitamin D"
        />
        <SetupDate label="Start date" />
      </div>
      <PredictButton className="absolute top-[665px] left-1/2 w-[290px] -translate-x-1/2">Start trial</PredictButton>
    </PanelScene>
  )
}
