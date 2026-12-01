import { AiScreen, AiThreadHeader, AnsweredAgainThread } from "./parts"

export const title = "Answered again"

// Figma 1228:52104: the Vitamin D follow-up thread: an open question from 25 Nov answered again now that there are 28 nights of data, with a glass card to close it.
export default function AnsweredAgain() {
  return (
    <AiScreen>
      <AiThreadHeader title="Vitamin D follow-up" />
      <AnsweredAgainThread card="glass" />
    </AiScreen>
  )
}
