import { HeartIcon } from "lucide-react"

import { PredictButton } from "@workspace/ui/predict/app"

import { WhitePage } from "./parts"

export const title = "Welcome (white)"

// Figma 915:5040: the first screen of Predict White. A heart in a 120px
// lavender circle, "Welcome to Predict", "Your health, in plain white." and
// Continue. (The app map shows this frame dimmed.)
export default function WelcomeWhite() {
  return (
    <WhitePage back={false}>
      <div className="flex w-full flex-col items-center gap-3.5 pt-[74px] text-center">
        <span className="flex size-[120px] items-center justify-center rounded-full bg-lavender text-brand dark:text-primary">
          <HeartIcon className="size-[52px]" strokeWidth={1.5} />
        </span>
        <h1 className="text-[28px] leading-[34px] font-medium text-foreground">Welcome to Predict</h1>
        <p className="text-base leading-[22px] text-subtle">Your health, in plain white.</p>
      </div>
      <PredictButton block>Continue</PredictButton>
    </WhitePage>
  )
}
