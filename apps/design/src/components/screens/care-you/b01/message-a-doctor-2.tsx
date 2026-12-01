import { Bubble, DoctorThread, EarlierMessages } from "./parts"

export const title = "Message a doctor"

// Figma 1282:61887: the thread with Dr. Mehta: moving Thursday, the reply, and a question sent from Predict AI.
export default function MessageADoctor2() {
  return (
    <DoctorThread top={242}>
      <EarlierMessages />
      <Bubble from="me" meta="Sent from Predict AI, Wed 10:42 am">
        Should I take my vitamin D twice a week?
      </Bubble>
    </DoctorThread>
  )
}
