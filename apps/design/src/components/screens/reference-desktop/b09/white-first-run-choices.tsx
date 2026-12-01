import { Actions, DesktopPage, GoodToKnow, PLACEHOLDER, SwitchCard, WideLayout } from "./parts"

export const title = "White: First run / Choices"

// Figma 903:17381: first-run choices. "Show results" and "Share with doctor" toggles (both off), "Next", and a Good to know note.
export default function WhiteFirstRunChoices() {
  return (
    <DesktopPage>
      <WideLayout title="Your choices" side={<GoodToKnow>{PLACEHOLDER}</GoodToKnow>}>
        <SwitchCard rows={[{ label: "Show results" }, { label: "Share with doctor" }]} />
        <Actions primary="Next" />
      </WideLayout>
    </DesktopPage>
  )
}
