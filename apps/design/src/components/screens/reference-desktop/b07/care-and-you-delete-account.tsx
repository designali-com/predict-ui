import { Trash2 } from "lucide-react"

import { MessagePage, PrimaryAction, SecondaryAction } from "./parts"

export const title = "Care and You / Delete account"

// Figma 903:13819: desktop delete-account confirmation, a bin glyph, Delete account and Keep it.
export default function CareAndYouDeleteAccount() {
  return (
    <MessagePage icon={Trash2} title="Delete your account?" lead="This removes your data. It cannot be undone.">
      <PrimaryAction>Delete account</PrimaryAction>
      <SecondaryAction>Keep it</SecondaryAction>
    </MessagePage>
  )
}
