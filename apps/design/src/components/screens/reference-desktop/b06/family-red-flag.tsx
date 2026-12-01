import { BellRing } from "lucide-react"

import { PredictButton } from "@workspace/ui/predict/app/predict-button"

import { DesktopShell, IconPrompt } from "./parts"

export const title = "Family / Red flag"

// Figma 903:13065: a family red flag asking to check in on Mum, with Call Mum and Dismiss.
export default function FamilyRedFlag() {
  return (
    <DesktopShell>
      <IconPrompt
        icon={<BellRing />}
        title="Please check in"
        lead="Mum's resting heart rate has been high for 3 days."
        actions={
          <>
            <PredictButton>Call Mum</PredictButton>
            <PredictButton variant="accent" className="text-sm">
              Dismiss
            </PredictButton>
          </>
        }
      />
    </DesktopShell>
  )
}
