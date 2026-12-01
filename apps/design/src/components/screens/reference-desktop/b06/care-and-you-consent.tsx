import { DesktopShell, PageHeading, SwitchCard, TwoColumn } from "./parts"

export const title = "Care and You / Consent"

// Figma 903:13650: consent switches (share with doctor and wearable data on, research use off).
export default function CareAndYouConsent() {
  return (
    <DesktopShell>
      <PageHeading title="Your consent" lead="Change any time." />
      <TwoColumn>
        <SwitchCard
          items={[
            { label: "Share with doctor", on: true },
            { label: "Research use", on: false },
            { label: "Wearable data", on: true },
          ]}
        />
      </TwoColumn>
    </DesktopShell>
  )
}
