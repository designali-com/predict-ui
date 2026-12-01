import { DesktopPage, GoodToKnow } from "../b01/parts"
import { PersonCard, PrimaryAction, SecondaryAction } from "./parts"

export const title = "Predict White / Is this you?"

// Figma 903:16082: desktop identity check, a card with the name and birth date from the lab booking, Yes / Not me.
export default function PredictWhiteIsThisYou() {
  return (
    <DesktopPage title="Is this you?" lead="From your lab booking." aside={<GoodToKnow />}>
      <PersonCard name="Shivam K." detail="Born 14 Mar 1990" />
      <div className="flex gap-3">
        <PrimaryAction>Yes, that is me</PrimaryAction>
        <SecondaryAction>Not me</SecondaryAction>
      </div>
    </DesktopPage>
  )
}
