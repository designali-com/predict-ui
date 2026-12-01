import { ChatInput, ChatLine, DesktopRefPage, RefAction } from "./parts"

export const title = "Quick log / Chat confirm"

// Figma 903:14339: Quick log confirm on desktop, a 5 km run to confirm or edit, with a Confirm action.
export default function QuickLogChatConfirm() {
  return (
    <DesktopRefPage title="Quick log">
      <ChatLine from="user">Morning run 5 km</ChatLine>
      <ChatLine from="ai">Add a 5 km run, about 30 min? Confirm below.</ChatLine>
      <ChatInput placeholder="Confirm or edit" />
      <RefAction>Confirm</RefAction>
    </DesktopRefPage>
  )
}
