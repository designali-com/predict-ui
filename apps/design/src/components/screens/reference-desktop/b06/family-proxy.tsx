import { Users } from "lucide-react"

import { PredictButton } from "@workspace/ui/predict/app/predict-button"

import { DesktopShell, IconPrompt } from "./parts"

export const title = "Family / Proxy"

// Figma 903:13020: acting for Mum as a proxy, with a Stop acting action.
export default function FamilyProxy() {
  return (
    <DesktopShell>
      <IconPrompt
        icon={<Users />}
        title="Acting for Mum"
        lead="You are viewing with her permission."
        actions={<PredictButton>Stop acting</PredictButton>}
      />
    </DesktopShell>
  )
}
