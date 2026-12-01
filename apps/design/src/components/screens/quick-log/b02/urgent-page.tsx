import { ShieldIcon } from "lucide-react"

import { StatusBar, VioletBackdrop } from "@workspace/ui/predict/app/app-page"
import { PredictButton } from "@workspace/ui/predict/app/predict-button"

import { Screen } from "../../screen"

export const title = "Urgent page"

// Figma 1012:6096: a full page when a log may need care now: Call 112, or Not urgent, go back.
export default function UrgentPage() {
  return (
    <Screen>
      <VioletBackdrop variant="fade" />
      <StatusBar />
      <main className="flex flex-col items-center gap-4 px-2.5 pt-[221px] pb-6">
        <div className="flex flex-col items-center gap-3.5 text-center">
          <span className="flex size-[120px] items-center justify-center rounded-full bg-lavender text-brand dark:text-primary">
            <ShieldIcon className="size-[52px] fill-current" strokeWidth={1.2} aria-hidden="true" />
          </span>
          <h1 className="text-[28px] leading-[34px] font-medium">This may need care now</h1>
          <p className="text-base leading-[22px] text-muted-foreground">If this is an emergency, call 112.</p>
        </div>
        <PredictButton className="w-[272px]" render={<a href="tel:112" />} nativeButton={false}>
          Call 112
        </PredictButton>
        <PredictButton variant="accent" className="w-[272px] text-sm leading-5">
          Not urgent, go back
        </PredictButton>
      </main>
    </Screen>
  )
}
