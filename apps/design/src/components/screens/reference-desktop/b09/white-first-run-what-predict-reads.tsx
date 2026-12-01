import { Actions, DesktopPage, GoodToKnow, PLACEHOLDER, SwitchCard, WideLayout } from "./parts"

export const title = "White: First run / What Predict reads"

// Figma 903:17500: first-run data choices, no lead. Heart rate and Sleep on, Activity off, "Allow", and a Good to know note.
export default function WhiteFirstRunWhatPredictReads() {
  return (
    <DesktopPage>
      <WideLayout title="What Predict reads" side={<GoodToKnow>{PLACEHOLDER}</GoodToKnow>}>
        <SwitchCard
          rows={[
            { label: "Heart rate", on: true },
            { label: "Sleep", on: true },
            { label: "Activity" },
          ]}
        />
        <Actions primary="Allow" />
      </WideLayout>
    </DesktopPage>
  )
}
