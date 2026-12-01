import { ListGroup } from "@workspace/ui/predict/app/list-row"
import { SurfaceCard } from "@workspace/ui/predict/app/surface-card"

import { Actions, DesktopPage, GoodToKnow, SwitchRow } from "./parts"

export const title = "Predict White / Your choices"

const CHOICES = ["Show results", "Share with doctor", "Wearable data"]

// Figma 903:16132: consent choices on desktop, three switches all off (show results, share with doctor, wearable data) and Save.
export default function PredictWhiteYourChoices() {
  return (
    <DesktopPage title="Your choices" lead="Nothing is on until you switch it on." aside={<GoodToKnow />}>
      <SurfaceCard tone="lavender" padding="none" className="w-full p-2">
        <ListGroup divided>
          {CHOICES.map((choice) => (
            <div key={choice} role="listitem">
              <SwitchRow label={choice} />
            </div>
          ))}
        </ListGroup>
      </SurfaceCard>
      <Actions primary="Save" />
    </DesktopPage>
  )
}
