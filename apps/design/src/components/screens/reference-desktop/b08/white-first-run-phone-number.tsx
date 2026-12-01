import { Actions, DesktopPage, GoodToKnow, TintField } from "./parts"

export const title = "White: First run / Phone number"

// Figma 903:17233: first run on desktop, "Your number" with a phone field, Send code and a Good to know note.
export default function WhiteFirstRunPhoneNumber() {
  return (
    <DesktopPage title="Your number" aside={<GoodToKnow />}>
      <TintField label="Phone" defaultValue="+91 98765 43210" />
      <Actions primary="Send code" />
    </DesktopPage>
  )
}
