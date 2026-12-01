import { Plus } from "lucide-react"

import { GlassCard } from "@workspace/ui/components/liquid-glass/glass-card"
import { PageLead, PageTitle, StatusBar, VioletBackdrop } from "@workspace/ui/predict/app/app-page"
import { AppleIcon } from "@workspace/ui/predict/app/icons"
import { PredictButton } from "@workspace/ui/predict/app/predict-button"

import { Screen } from "../../screen"

export const title = "Start / Connect wearable"

// Figma 903:237: Connect a wearable during setup, four watches each with
// Connect in a glass card, and Skip for now.
const wearables = ["Apple Watch", "Samsung Galaxy Watch", "Fitbit Versa", "Garmin Forerunner"]

export default function StartConnectWearable() {
  return (
    <Screen>
      <VioletBackdrop />
      <StatusBar />
      <PageTitle className="absolute top-[112px] left-1/2 w-[248px] -translate-x-1/2 text-center">
        Connect a wearable
      </PageTitle>
      <PageLead className="absolute top-[215px] left-1/2 w-[313px] -translate-x-1/2 text-center">
        Add one now or later.
      </PageLead>

      <GlassCard
        tint={0.55}
        className="absolute top-[315px] left-1/2 flex w-[381px] -translate-x-1/2 flex-col gap-6 rounded-[40px] bg-lavender/20 p-[30px] shadow-surface"
      >
        <ul className="flex flex-col gap-6">
          {wearables.map((name) => (
            <li key={name} className="flex h-7 items-center justify-between gap-3">
              <span className="flex items-center gap-1.5 text-base leading-5 text-foreground">
                <AppleIcon className="size-[15px]" />
                {name}
              </span>
              <PredictButton size="xs" className="w-[85px] gap-0.5 px-2 text-xs" aria-label={`Connect ${name}`}>
                <Plus strokeWidth={1.75} />
                Connect
              </PredictButton>
            </li>
          ))}
        </ul>
      </GlassCard>

      <PredictButton className="absolute top-[579px] left-1/2 w-[290px] -translate-x-1/2">Skip for now</PredictButton>
    </Screen>
  )
}
