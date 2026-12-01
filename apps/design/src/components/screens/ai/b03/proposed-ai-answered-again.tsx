import { AppDock, ChatThreadHeader } from "@workspace/ui/predict/app"

import { AiScreen, AnsweredAgainThread } from "./parts"

export const title = "Proposed AI / Answered again"

// Figma 1009:3489: the earlier "Answered again" frame: the white thread header and white card, a grey composer field, and the plain dock with nothing selected.
export default function ProposedAiAnsweredAgain() {
  return (
    <AiScreen composerTone="filled" dock={<AppDock active={null} />}>
      <ChatThreadHeader title="Sleep last night" className="ms-[3px] w-[345px]" />
      <AnsweredAgainThread card="white" />
    </AiScreen>
  )
}
