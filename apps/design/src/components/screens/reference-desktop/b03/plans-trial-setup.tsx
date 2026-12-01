import { ClinicianInput } from "@workspace/ui/predict/app"
import { Actions, DesktopPage, GoodToKnow, WideLayout } from "./parts"

export const title = "Plans / Trial setup"

// Figma 903:12224: set up a supplement trial (length, marker to watch, start date), Start trial.
const FIELDS = [
  { label: "Length", value: "28 days" },
  { label: "Marker to watch", value: "Vitamin D" },
  { label: "Start date", value: "Tomorrow" },
]

export default function PlansTrialSetup() {
  return (
    <DesktopPage>
      <WideLayout
        title="Set up your trial"
        lead="We compare before and after."
        side={<GoodToKnow>Placeholder content for design review. Values are examples.</GoodToKnow>}
      >
        {FIELDS.map((field) => (
          <label key={field.label} className="flex w-full flex-col gap-1.5">
            <span className="text-[13px] leading-none font-medium text-subtle">{field.label}</span>
            <ClinicianInput defaultValue={field.value} className="text-subtle" />
          </label>
        ))}
        <Actions primary="Start trial" />
      </WideLayout>
    </DesktopPage>
  )
}
