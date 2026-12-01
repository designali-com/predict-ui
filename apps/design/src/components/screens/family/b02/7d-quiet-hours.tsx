import { FamilyRow, ShareSwitch } from "@workspace/ui/predict/app/family"

import { Screen } from "../../screen"
import { FamilyCard, FamilyCardText, FamilyCardTitle, FamilyPage } from "./parts"

export const title = "7d Quiet hours"

// Figma 1243:54674: quiet hours for alerts about Meera follow Rohan's own setting in You; urgent alerts are let through.
export default function QuietHours() {
  return (
    <Screen>
      <FamilyPage>
        <FamilyCard className="gap-1.5">
          <FamilyCardTitle>Quiet hours</FamilyCardTitle>
          <FamilyCardText>Your own setting, the one in You. Alerts about Meera follow it.</FamilyCardText>
          <div role="list" className="w-full">
            <FamilyRow title="Change in You" status="10 pm to 7 am" className="h-12" />
          </div>
          <ShareSwitch label="Let urgent alerts through" defaultChecked />
        </FamilyCard>
      </FamilyPage>
    </Screen>
  )
}
