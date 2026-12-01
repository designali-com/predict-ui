import { PredictButton } from "@workspace/ui/predict/app"

import { AiButtonRow, AiGlassCard, AiScreen, AiThreadHeader } from "./parts"

export const title = "No connection"

// Figma 1228:51741: offline in a thread: a glass card says the question stays in the field, with Try again and Past chats.
export default function NoConnection() {
  return (
    <AiScreen>
      <AiThreadHeader title="Sleep last night" />
      <AiGlassCard className="mt-[15px] ms-[2px]">
        <div role="alert" className="flex flex-col gap-3">
          <p className="text-base leading-[21px] font-medium text-foreground">No connection</p>
          <p className="text-sm leading-[18px] text-foreground/70">
            Your question stays in the field. You can read past chats.
          </p>
        </div>
        <AiButtonRow>
          <PredictButton className="text-[15px]">Try again</PredictButton>
          <PredictButton variant="soft" className="text-[15px]">
            Past chats
          </PredictButton>
        </AiButtonRow>
      </AiGlassCard>
    </AiScreen>
  )
}
