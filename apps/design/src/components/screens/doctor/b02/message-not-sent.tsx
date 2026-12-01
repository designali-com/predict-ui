"use client"

import * as React from "react"

import { Bubble, DoctorPage, MessageComposer, PatientStrip } from "./parts"

export const title = "Message not sent"

// Figma 1270:44487: Messages with Rohan K. where the last reply failed: a dashed bubble with "Not sent. No connection. Tap to try again."
export default function MessageNotSent() {
  const [sent, setSent] = React.useState(false)
  return (
    <DoctorPage tabs="messages" top={198} gap={0} overlay={<MessageComposer />}>
      <PatientStrip />
      <div className="mt-5 flex flex-col gap-[25px]">
        <Bubble from="mine" meta="Dr. Mehta, Tue 5:20 pm">
          Yes. Pick a time under My bookings.
        </Bubble>
        <Bubble from="theirs" meta="Sent from Predict AI, Wed 10:42 am">
          Should I take my vitamin D twice a week?
        </Bubble>
        <Bubble
          from="mine"
          failed={!sent}
          onRetry={() => setSent(true)}
          meta={sent ? "Dr. Mehta, now" : "Not sent. No connection. Tap to try again."}
        >
          Let us talk about this on Thu, 3 Dec.
        </Bubble>
      </div>
    </DoctorPage>
  )
}
