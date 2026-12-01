import { FileTextIcon } from "lucide-react"

import { ConfirmationHero, ConfirmationText } from "@workspace/ui/predict/app/confirmation"
import { PredictButton } from "@workspace/ui/predict/app/predict-button"

import { CareScene } from "./parts"

export const title = "6 Shared"

// Figma 1281:61516: Shared with Dr. Mehta for the Thu, 3 Dec visit, with Done and Stop sharing.
export default function Shared() {
  return (
    <CareScene>
      <div className="absolute top-[178px] left-0 flex w-[402px] flex-col items-center gap-3.5 px-2.5 pt-5 pb-6">
        <ConfirmationHero icon={<FileTextIcon strokeWidth={1.25} />} title="Shared with Dr. Mehta">
          <ConfirmationText>
            For your visit on Thu, 3 Dec. You will see when Dr. Mehta opens it. If you stop, Dr. Mehta keeps this
            page. Nothing new reaches them.
          </ConfirmationText>
        </ConfirmationHero>
        <PredictButton className="w-[290px]">Done</PredictButton>
        <PredictButton variant="accent" className="w-[290px] text-base">
          Stop sharing
        </PredictButton>
      </div>
    </CareScene>
  )
}
