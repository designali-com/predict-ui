import { Download } from "lucide-react"

import { ConfirmationHero, ConfirmationText } from "@workspace/ui/predict/app/confirmation"
import { PredictButton } from "@workspace/ui/predict/app/predict-button"

import { YouPage } from "./parts"

export const title = "Export: saved"

// Figma 1282:65202: Your file is saved: where you chose, keep it private, and Done.

export default function ExportSaved() {
  return (
    <YouPage top={229}>
      <div className="flex w-[382px] flex-col items-center gap-3.5">
        <ConfirmationHero icon={<Download strokeWidth={1.5} />} title="Your file is saved">
          <ConfirmationText>
            It is where you chose. It holds health information, so keep it somewhere private.
          </ConfirmationText>
        </ConfirmationHero>
        <PredictButton className="w-[290px]">Done</PredictButton>
      </div>
    </YouPage>
  )
}
