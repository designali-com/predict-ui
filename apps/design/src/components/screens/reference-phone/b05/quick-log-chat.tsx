import { ChatBubble, GoodToKnow, LogField, SentBubble, WhitePage } from "./parts"

export const title = "Quick log / Chat"

// Figma 903:5142: Quick log by chat: "Had 2 rotis and dal for lunch", the
// reply with its estimate, the "Log anything" field, and the dock on Add.
export default function QuickLogChat() {
  return (
    <WhitePage title="Quick log" back={false} dock="add">
      <SentBubble>Had 2 rotis and dal for lunch</SentBubble>
      <ChatBubble>Logged lunch: about 520 kcal, 24 g protein.</ChatBubble>
      <LogField placeholder="Log anything" />
      <GoodToKnow>Placeholder content for design review. Values are examples.</GoodToKnow>
    </WhitePage>
  )
}
