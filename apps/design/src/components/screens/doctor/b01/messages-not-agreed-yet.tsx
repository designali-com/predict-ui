import { CardNote, DoctorCard, PatientScene } from "./parts"

export const title = "Messages: not agreed yet"

// Figma 1270:8073: Rohan's Messages tab with no messages: the patient has not agreed to messages with Mehta Health.
export default function MessagesNotAgreedYet() {
  return (
    <PatientScene tab="messages">
      <DoctorCard>
        <CardNote title="No messages yet" tone="subtle">
          Priya has not agreed to messages with Mehta Health. They can turn this on under Consent.
        </CardNote>
      </DoctorCard>
    </PatientScene>
  )
}
