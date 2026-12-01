import { PlanCalendarIcon, PlanHeader, PlanPersonIcon, PlanPulseIcon, PlanShieldIcon } from "@workspace/ui/predict/app/plans"
import { ListGroup } from "@workspace/ui/predict/app/list-row"

import { OptionRow, PlanCard, PlansPage, RecoverIcon } from "./parts"

export const title = "Modes (names assumed)"

// Figma 1278:57950: Modes: Steady is on; Focus, Recover, Ease and Medical are off.
// What Predict says changes, the record keeps going.

export default function ModesNamesAssumed() {
  return (
    <PlansPage>
      <PlanCard>
        <PlanHeader title="Modes" description="What Predict says changes. Your record keeps going." />
        <ListGroup className="-mt-1.5 gap-[7px]">
          <OptionRow icon={<PlanShieldIcon />} title="Steady" description="Getting on with it" meta="On" />
          <OptionRow icon={<PlanPulseIcon />} title="Focus" description="I am going after something" meta="Off" />
          <OptionRow icon={<RecoverIcon />} title="Recover" description="I am ill or injured" meta="Off" />
          <OptionRow icon={<PlanCalendarIcon />} title="Ease" description="I want a break from all this" meta="Off" />
          <OptionRow icon={<PlanPersonIcon />} title="Medical" description="A procedure or a hospital stay" meta="Off" />
        </ListGroup>
      </PlanCard>
    </PlansPage>
  )
}
