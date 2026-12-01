import { DesktopRefPage, RefAction, RefField } from "./parts"

export const title = "Care and You / Book a visit"

// Figma 903:13195: Book a visit on desktop, doctor, date and time fields with a Continue action.
export default function CareAndYouBookAVisit() {
  return (
    <DesktopRefPage title="Book a visit" lead="Pick a time.">
      <RefField label="Doctor" defaultValue="Dr. Mehta" />
      <RefField label="Date" defaultValue="Thu, 28 Nov" />
      <RefField label="Time" defaultValue="10:30 am" />
      <RefAction>Continue</RefAction>
    </DesktopRefPage>
  )
}
