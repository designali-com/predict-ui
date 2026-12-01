import { Mic } from "lucide-react"
import { PredictButton } from "@workspace/ui/predict/app/predict-button"

import { FlowPage, GoodToKnow } from "./parts"

export const title = "Chat confirm (run)"

// Figma 915:1458: Quick log by chat. "Morning run 5 km" from the person, the
// reply "Add a 5 km run, about 30 min? Confirm below.", the confirm-or-edit
// field with the mic, the note and Confirm. Drawn at 40% opacity in the map.

export default function ChatConfirmRun() {
  return (
    <FlowPage title="Quick log" back={false} className="opacity-40">
      <div className="flex w-full justify-end">
        <p className="w-[282px] rounded-[20px] bg-brand p-3.5 text-[15px] leading-[21px] text-white dark:bg-primary dark:text-primary-foreground">
          Morning run 5 km
        </p>
      </div>
      <p className="w-[282px] rounded-[20px] bg-lavender p-3.5 text-[15px] leading-[21px] text-foreground dark:bg-white/10">
        Add a 5 km run, about 30 min? Confirm below.
      </p>
      <label className="flex w-full items-center gap-2.5 rounded-full border border-border bg-tint px-4 py-3.5 focus-within:ring-2 focus-within:ring-brand/30">
        <input
          aria-label="Confirm or edit"
          placeholder="Confirm or edit"
          className="min-w-0 flex-1 bg-transparent text-[15px] leading-none text-foreground outline-none placeholder:text-subtle"
        />
        <button type="button" aria-label="Speak" className="shrink-0 text-brand dark:text-primary">
          <Mic className="size-5" strokeWidth={1.75} />
        </button>
      </label>
      <GoodToKnow radius="lg" glow>
        Placeholder content for design review. Values are examples.
      </GoodToKnow>
      <PredictButton block>Confirm</PredictButton>
    </FlowPage>
  )
}
