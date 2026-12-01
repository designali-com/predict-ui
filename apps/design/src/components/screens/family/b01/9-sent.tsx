"use client"

import { FIRST_MESSAGE, MessageScreen } from "./parts"

export const title = "9 Sent"

// Figma 1238:53272: Rohan said hello. His lavender "Hello" under Meera's
// message, sent at 7:42 pm.
export default function Sent() {
  return <MessageScreen initial={[FIRST_MESSAGE, { from: "mine", text: "Hello", time: "Sent, 7:42 pm" }]} />
}
