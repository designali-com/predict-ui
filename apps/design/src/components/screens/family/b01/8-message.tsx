"use client"

import { FIRST_MESSAGE, MessageScreen } from "./parts"

export const title = "8 Message"

// Figma 1238:53117: messages with Meera. Her contact card with Call, "Reached
// home. Tea is on.", the Say hello and Call me? replies and the composer.
export default function Message() {
  return <MessageScreen initial={[FIRST_MESSAGE]} />
}
