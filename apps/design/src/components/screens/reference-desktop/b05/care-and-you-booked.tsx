import { CalendarIcon } from "lucide-react"

import { ActionRow, DesktopPage, PrimaryAction, SecondaryAction, StatusHero, StatusLayout } from "./parts"

export const title = "Care and You / Booked"

// Figma 903:13378: booking confirmed, "You are booked" for Thu, 28 Nov, with Add to calendar and Done.
export default function CareAndYouBooked() {
  return (
    <DesktopPage>
      <StatusLayout>
        <StatusHero icon={<CalendarIcon />} title="You are booked">
          Thu, 28 Nov at 10:30 am.
        </StatusHero>
        <ActionRow>
          <PrimaryAction>Add to calendar</PrimaryAction>
          <SecondaryAction>Done</SecondaryAction>
        </ActionRow>
      </StatusLayout>
    </DesktopPage>
  )
}
