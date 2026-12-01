import { Actions, DesktopPage, GoodToKnow, TintField } from "./parts"

export const title = "White: First run / Code"

// Figma 903:17281: first run on desktop, "Enter the code" with the six-digit code field and Verify.
export default function WhiteFirstRunCode() {
  return (
    <DesktopPage title="Enter the code" aside={<GoodToKnow />}>
      <TintField label="Code" defaultValue="4 8 2 9 1 7" />
      <Actions primary="Verify" />
    </DesktopPage>
  )
}
