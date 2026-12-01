import { ShieldIcon } from "lucide-react"

import { DesktopRefPage, RefAction } from "./parts"

export const title = "AI, voice, tablet / Refusal"

// Figma 903:14050: AI refusal on desktop, a shield, "I cannot help with that" and a Message my doctor action.
export default function AiVoiceTabletRefusal() {
  return (
    <DesktopRefPage aside={null}>
      <div className="flex w-[1826px] flex-col items-center gap-3 pt-[74px] text-center">
        <span className="mb-1 flex size-[120px] items-center justify-center rounded-full bg-lavender text-brand dark:text-primary">
          <ShieldIcon className="size-14" strokeWidth={1.25} aria-hidden="true" />
        </span>
        <h1 className="text-[28px] leading-9 font-medium text-foreground">I cannot help with that</h1>
        <p className="text-[15px] text-subtle">Please ask your doctor about dosing.</p>
      </div>
      <RefAction>Message my doctor</RefAction>
    </DesktopRefPage>
  )
}
