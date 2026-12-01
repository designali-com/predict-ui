import { Actions, DesktopPage, GoodToKnow, PLACEHOLDER, SwitchCard, WideLayout } from "./parts"

export const title = "Predict White / Permissions: what Predict reads"

// Figma 903:16395: permissions. Heart rate and Sleep on, Activity off, "Allow", and a Good to know note.
export default function PredictWhitePermissionsWhatPredictReads() {
  return (
    <DesktopPage>
      <WideLayout title="What Predict reads" lead="You choose." side={<GoodToKnow>{PLACEHOLDER}</GoodToKnow>}>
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
