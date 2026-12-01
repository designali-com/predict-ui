import { ChatInput, ChatLine, DesktopRefPage } from "./parts"

export const title = "Quick log / Chat"

// Figma 903:14271: Quick log chat on desktop, a lunch entry, the logged reply and the Log anything box.
export default function QuickLogChat() {
  return (
    <DesktopRefPage title="Quick log" dock="log">
      <ChatLine from="user">Had 2 rotis and dal for lunch</ChatLine>
      <ChatLine from="ai">Logged lunch: about 520 kcal, 24 g protein.</ChatLine>
      <ChatInput placeholder="Log anything" />
    </DesktopRefPage>
  )
}
