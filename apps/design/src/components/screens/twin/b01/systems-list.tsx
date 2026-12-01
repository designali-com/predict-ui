import { Screen } from "../../screen"
import { CardHeader, OpenButton, SystemLine, TwinCard, TwinPage } from "./parts"

export const title = "Systems list"

// Figma 1211:10186: every body system from the 12 Nov report: heart above,
// vitamins waiting for a unit, blood sugar, bones and immune in range, brain
// not measured; then Reports, 3 saved.
export default function SystemsList() {
  return (
    <Screen>
      <TwinPage>
        <TwinCard className="gap-6">
          <CardHeader
            title="Your systems"
            detail="1 above, 1 waiting, from 12 Nov 2026"
            tone="brand"
            icon={<OpenButton label="Open your systems" />}
          />
          <SystemLine name="Heart and blood vessels" detail="1 above" tone="brand" />
          <SystemLine name="Vitamins and minerals" detail="1 waiting for a unit" tone="brand" />
          <SystemLine name="Blood sugar" detail="In your lab’s range" tone="subtle" />
          <SystemLine name="Bones" detail="In your lab’s range" tone="subtle" />
          <SystemLine name="Immune" detail="In your lab’s range" tone="subtle" />
          <SystemLine name="Brain" detail="Not measured in this report" tone="subtle" />
        </TwinCard>
        <TwinCard>
          <CardHeader
            title="Reports"
            detail="3 saved. Add a report"
            tone="subtle"
            icon={<OpenButton label="Open reports" />}
            className="[&>div]:gap-[11px]"
          />
        </TwinCard>
      </TwinPage>
    </Screen>
  )
}
