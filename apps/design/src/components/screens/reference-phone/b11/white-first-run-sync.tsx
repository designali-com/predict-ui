import { RingPage } from "./parts"

export const title = "White: First run / Sync"

// Figma 903:6609: Syncing, the first sync. The ring at 60 percent marked
// Working, then a Good to know note.
export default function WhiteFirstRunSync() {
  return <RingPage title="Syncing" lead="First sync" score={60} label="percent" status="Working" />
}
