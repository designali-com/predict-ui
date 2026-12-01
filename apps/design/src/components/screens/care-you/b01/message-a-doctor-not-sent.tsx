import { Bubble, DoctorThread, EarlierMessages } from "./parts"

export const title = "Message a doctor: not sent"

// Figma 1282:61980: the Dr. Mehta thread with the last message not sent (no connection), tap to try again.
export default function MessageADoctorNotSent() {
  return (
    <DoctorThread top={256}>
      <EarlierMessages />
      <Bubble from="me" failed meta="Not sent. No connection. Tap to try again.">
        Should I take my vitamin D twice a week?
      </Bubble>
    </DoctorThread>
  )
}
