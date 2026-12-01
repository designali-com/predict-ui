import { Heart } from "lucide-react"

import { Screen } from "../../screen"
import { LogPod, PodAction, PodHeader, PodPill, QuickLogDock, TodayHero } from "./parts"

export const title = "Mood, very low"

// Figma 1096:7367: after a very low mood answer the pod offers 112 and the Tele-MANAS helpline (14416).
export default function MoodVeryLow() {
  return (
    <Screen>
      <TodayHero />
      <LogPod tone="dark" aria-label="Mood" className="bottom-[94px] p-[30px]">
        <PodHeader icon={Heart} title="Mood" closeMuted />
        <p className="text-lg leading-[1.25] font-medium">Your answer is saved.</p>
        <div className="flex w-[243px] flex-col gap-[1.25em] text-[15px] leading-[1.25]">
          <p>An answer like this can need care today. If you feel unwell or unsafe, call 112 now.</p>
          <p>You can also call Tele-MANAS, the free mental-health helpline, on 14416, at any hour.</p>
        </div>
        <PodAction render={<a href="tel:112" />} nativeButton={false}>
          Call 112
        </PodAction>
        <PodPill className="h-12 w-full justify-center border-white/28 bg-white/12 text-base leading-6">
          Call 14416
        </PodPill>
        <button
          type="button"
          className="flex h-11 items-center justify-center rounded-full text-[15px] leading-[1.25] font-medium outline-none hover:opacity-80 focus-visible:ring-2 focus-visible:ring-white/50"
        >
          Undo this answer
        </button>
      </LogPod>
      <QuickLogDock logOpen />
    </Screen>
  )
}
