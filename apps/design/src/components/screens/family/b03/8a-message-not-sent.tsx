"use client"

import { FIRST_MESSAGE } from "../b01/parts"
import { RetryMessageScreen } from "./parts"

export const title = "8a Message not sent"

// Figma 1243:54862: the message page with Meera while offline. "Hello" is
// marked "Not sent. You are offline." with Try again over the composer.
export default function MessageNotSent() {
  return (
    <RetryMessageScreen
      initial={[FIRST_MESSAGE]}
      failed={{ from: "mine", text: "Hello", time: "Not sent. You are offline." }}
    />
  )
}
