"use client"

import { MessageScreen } from "../b01/parts"

export const title = "H2 Hello back (Rohan’s phone)"

// Figma 1248:56867: Rohan's thread with Meera. His "Hello" at 7:42 pm and her
// reply, "Hello back. Walked to the temple today." Quick replies and composer.
export default function HelloBack() {
  return (
    <MessageScreen
      initial={[
        { from: "mine", text: "Hello", time: "Sent, 7:42 pm" },
        { from: "theirs", text: "Hello back. Walked to the temple today.", time: "Meera, 7:50 pm" },
      ]}
    />
  )
}
