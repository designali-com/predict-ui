import { CardNote, DoctorPage, MainAction, PageCard, PageHeading, SecondAction } from "./parts"

export const title = "Invited, not agreed"

// Figma 1270:43631: Neha R. was invited on 25 Nov and has not agreed: nothing is shared yet, Send invite again or Cancel invite.
export default function InvitedNotAgreed() {
  return (
    <DoctorPage>
      <PageCard>
        <PageHeading title="Neha R." lead="Invited 25 Nov. Not agreed yet." />
      </PageCard>
      <PageCard className="items-center">
        <CardNote title="Nothing is shared yet">
          Their data shows here after they pick what to share with Mehta Health, by data type.
        </CardNote>
        <MainAction>Send invite again</MainAction>
        <SecondAction>Cancel invite</SecondAction>
      </PageCard>
    </DoctorPage>
  )
}
