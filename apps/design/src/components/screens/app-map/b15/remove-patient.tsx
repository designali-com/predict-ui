import { AppSheet, AppSheetDescription, AppSheetTitle, PredictButton, StatusBar } from "@workspace/ui/predict/app"

import { Screen } from "../../screen"
import { SheetOption } from "../b02/parts"

export const title = "Remove patient"

// Figma 915:11704: a sheet over the dimmed patient list: "Remove this
// patient?", they keep their own data, Shivam K. (access ends today), Remove
// and Cancel.

export default function RemovePatient() {
  return (
    <Screen className="bg-tint">
      <div aria-hidden="true" className="flex flex-col gap-3 px-6 py-[90px]">
        {Array.from({ length: 4 }, (_, index) => (
          <div key={index} className="h-[90px] w-full rounded-[20px] bg-[#dadada] dark:bg-white/10" />
        ))}
      </div>
      <StatusBar className="z-50 text-white [&>span]:text-white" />
      <AppSheet
        scrimClassName="bg-black/85"
        handleClassName="h-[5px] w-11 rounded-[3px] bg-[#dadada] dark:bg-white/25"
        className="inset-x-0 top-[529px] bottom-0 gap-3.5 rounded-t-[28px] rounded-b-none px-6 py-5 shadow-none"
      >
        <AppSheetTitle className="text-2xl leading-none font-medium">Remove this patient?</AppSheetTitle>
        <AppSheetDescription className="text-[15px] leading-[21px]">They keep their own data.</AppSheetDescription>
        <SheetOption title="Shivam K." text="Access ends today." />
        <PredictButton block>Remove</PredictButton>
        <PredictButton block variant="accent" className="text-sm leading-5">
          Cancel
        </PredictButton>
      </AppSheet>
    </Screen>
  )
}
