import { CardHeading } from "@workspace/ui/predict/app/care"
import { ListGroup } from "@workspace/ui/predict/app/list-row"

import { CardAction, CareCard, CareNote, CareScene, DoctorRow, RAO_LINES } from "./parts"

export const title = "Care team with nobody yet"

// Figma 1281:61702: Choose a doctor when nobody is on the care team yet, or type a clinic code.
export default function CareTeamWithNobodyYet() {
  return (
    <CareScene>
      <CareCard className="gap-3">
        <CardHeading title="Choose a doctor" description="Nobody on your care team yet" />
        <ListGroup className="w-full gap-3">
          <DoctorRow letter="M" name="Dr. Mehta" lines={["Physician, Mehta Health", "Reg. no. 000000"]} />
          <DoctorRow letter="R" name="Dr. Rao" lines={RAO_LINES} />
        </ListGroup>
        <CareNote>The doctor sees only what you share. You can change your doctor later.</CareNote>
        <CardAction>Type a clinic code</CardAction>
      </CareCard>
    </CareScene>
  )
}
