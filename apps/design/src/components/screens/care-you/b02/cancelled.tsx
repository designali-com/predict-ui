import { ActionToast, BookingsCard, CarePage } from "./parts"

export const title = "Cancelled"

// Figma 1282:63489: My bookings after the video visit is cancelled (only Move left), with the Visit cancelled toast and Move it.
export default function Cancelled() {
  return (
    <CarePage>
      <BookingsCard cancelled />
      <ActionToast title="Visit cancelled." action="Move it" className="top-[682px] left-6" />
    </CarePage>
  )
}
