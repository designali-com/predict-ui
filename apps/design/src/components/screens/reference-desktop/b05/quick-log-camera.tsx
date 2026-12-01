import { CameraIcon } from "lucide-react"

import { ActionRow, DesktopPage, PrimaryAction, StatusHero, StatusLayout } from "./parts"

export const title = "Quick log / Camera"

// Figma 903:14473: meal camera, "Point at your meal" with a Take photo action.
export default function QuickLogCamera() {
  return (
    <DesktopPage>
      <StatusLayout>
        <StatusHero icon={<CameraIcon />} title="Point at your meal">
          We will estimate it.
        </StatusHero>
        <ActionRow>
          <PrimaryAction>Take photo</PrimaryAction>
        </ActionRow>
      </StatusLayout>
    </DesktopPage>
  )
}
