import { ChatInput, ChatLine, DesktopRefPage } from "./parts"

export const title = "AI, voice, tablet / AI home"

// Figma 903:13869: Ask Predict on desktop, a question about short sleep, the answer, and the Ask anything box.
export default function AiVoiceTabletAiHome() {
  return (
    <DesktopRefPage title="Ask Predict" dock="ask">
      <ChatLine from="ai">Why was my sleep short?</ChatLine>
      <ChatLine from="ai">Your HRV dipped and you slept 40 min less than usual.</ChatLine>
      <ChatInput placeholder="Ask anything" />
    </DesktopRefPage>
  )
}
