import { DesktopRefPage, RefAction, RefField } from "./parts"

export const title = "Family / Invite"

// Figma 903:12565: Invite someone on desktop, name and phone fields with a Send invite action.
export default function FamilyInvite() {
  return (
    <DesktopRefPage title="Invite someone" lead="They choose what to share.">
      <RefField label="Name" placeholder="Their name" />
      <RefField label="Phone number" placeholder="+91" />
      <RefAction>Send invite</RefAction>
    </DesktopRefPage>
  )
}
