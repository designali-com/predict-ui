import { BookingsCard, CarePage } from "./parts"

export const title = "My bookings"

// Figma 1282:63153: My bookings, the blood collection waiting to be confirmed and Dr. Mehta's video visit, each with Move, Prepare and Cancel.
export default function MyBookings() {
  return (
    <CarePage>
      <BookingsCard />
    </CarePage>
  )
}
