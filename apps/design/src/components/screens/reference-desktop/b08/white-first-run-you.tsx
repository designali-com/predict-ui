import { Actions, DesktopPage, GoodToKnow, TintField } from "./parts"

export const title = "White: First run / You"

// Figma 903:17329: first run on desktop, "About you" with name and birth date fields and Next.
export default function WhiteFirstRunYou() {
  return (
    <DesktopPage title="About you" aside={<GoodToKnow />}>
      <TintField label="Name" defaultValue="Shivam K." />
      <TintField label="Birth date" defaultValue="14 / 03 / 1990" />
      <Actions primary="Next" />
    </DesktopPage>
  )
}
