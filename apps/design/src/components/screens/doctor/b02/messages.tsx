import { Bubble, DoctorPage, MessageComposer, PatientStrip } from "./parts"

export const title = "Messages"

// Figma 1270:44381: the Messages tab with Rohan K.: the consent note, his questions and Dr. Mehta's reply, and the composer.
export default function Messages() {
  return (
    <DoctorPage tabs="messages" top={198} gap={0} overlay={<MessageComposer />}>
      <PatientStrip />
      <p className="mt-[18px] w-[288px] shrink-0 text-[13px] leading-[1.25] text-subtle">
        Rohan agreed to messages and can see who read them. Rohan is told: If this is an emergency, call 112.
      </p>
      <div className="mt-4 flex flex-col gap-[25px]">
        <Bubble from="theirs" meta="Sent, Mon 4:02 pm">
          Can I move Thursday to the afternoon?
        </Bubble>
        <Bubble from="mine" meta="Dr. Mehta, Tue 5:20 pm">
          Yes. Pick a time under My bookings.
        </Bubble>
        <Bubble from="theirs" meta="Sent from Predict AI, Wed 10:42 am">
          Should I take my vitamin D twice a week?
        </Bubble>
      </div>
    </DoctorPage>
  )
}
