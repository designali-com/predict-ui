import { FileText } from "lucide-react"

import { PredictButton } from "@workspace/ui/predict/app/predict-button"

import { TwinPage } from "./parts"

export const title = "A page cannot be read"

// Figma 1211:11212: one page of a scanned report is too dark to read. The other
// pages are kept; scan page 2 again or pick a file instead.
export default function APageCannotBeRead() {
  return (
    <TwinPage contentTop={113}>
      <div className="flex w-full flex-col items-center gap-4 px-2.5 pt-[122px]">
        <div className="flex w-full flex-col items-center gap-3.5 text-center">
          <span className="flex size-[120px] items-center justify-center rounded-full bg-lavender text-brand dark:text-primary">
            <FileText className="size-[52px]" strokeWidth={1.5} />
          </span>
          <h1 className="text-[26px] leading-[34px] font-medium">Page 2 is too dark to read</h1>
          <p className="w-[300px] text-base leading-[22px] text-subtle">
            The other pages are fine. Scan page 2 again in better light.
          </p>
        </div>
        <PredictButton className="w-[282px]">Scan page 2 again</PredictButton>
        <PredictButton variant="accent" className="w-[282px] text-base">
          Pick a file
        </PredictButton>
      </div>
    </TwinPage>
  )
}
