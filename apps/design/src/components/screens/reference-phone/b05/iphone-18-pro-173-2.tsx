import { Screen } from "../../screen"
import { AiBackdrop, AiDock, AiHomeActions, AiOrb, AiTopBar, TemporaryChatButton } from "./parts"

export const title = "iPhone 18 Pro - 173"

// Figma 932:2357: Ask PREDICT at rest: the orb with the PREDICT mark, Chat and
// Voice under it, the "Log your food" field, and the dock with Ask PREDICT open.
export default function IPhone18Pro1732() {
  return (
    <Screen>
      <AiBackdrop />
      <AiTopBar end={<TemporaryChatButton />} />
      <AiOrb x={199} y={367} width={302} height={260} markWidth={42} />
      <div className="absolute inset-x-0 top-[482px]">
        <AiHomeActions />
      </div>
      <AiDock />
    </Screen>
  )
}
