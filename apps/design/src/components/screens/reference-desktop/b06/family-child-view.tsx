import { DesktopShell, InfoCard, PageHeading, TwoColumn } from "./parts"

export const title = "Family / Child view"

// Figma 903:12969: a managed child's page (Aarav) with growth and sleep cards.
export default function FamilyChildView() {
  return (
    <DesktopShell>
      <PageHeading title="Aarav" lead="Managed by you." />
      <TwoColumn>
        <InfoCard title="Growth" text="On track." />
        <InfoCard title="Sleep" text="9.5 h average." />
      </TwoColumn>
    </DesktopShell>
  )
}
