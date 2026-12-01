import { PredictButton } from "@workspace/ui/predict/app"

import { PanelScene, SetupDate, SetupSelect } from "./parts"

export const title = "iPhone 18 Pro - 178"

// Figma 903:3763: "Start GLP-1 support", "Tell us about your treatment.": the
// medicine, the injection day (Sunday) and the start date, then "Continue",
// with the everything menu open in the dock.
export default function IPhone18Pro178() {
  return (
    <PanelScene dock="menu">
      <h1 className="absolute top-[187px] left-1/2 w-[248px] -translate-x-1/2 text-center text-[40px] leading-[1.1] font-normal text-foreground">
        Start GLP-1 support
      </h1>
      <p className="absolute top-[287px] left-1/2 w-[313px] -translate-x-1/2 text-center text-base text-foreground">
        Tell us about your treatment.
      </p>
      <div className="absolute top-[375px] left-1/2 flex w-[290px] -translate-x-1/2 flex-col gap-3">
        <SetupSelect label="Medicine" options={["Medicine", "Semaglutide", "Tirzepatide"]} defaultValue="Medicine" />
        <SetupSelect
          label="Injection day"
          options={["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"]}
          defaultValue="Sunday"
        />
        <SetupDate label="Start date" />
      </div>
      <PredictButton className="absolute top-[665px] left-1/2 w-[290px] -translate-x-1/2">Continue</PredictButton>
    </PanelScene>
  )
}
