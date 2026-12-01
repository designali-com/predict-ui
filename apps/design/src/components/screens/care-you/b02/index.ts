import { screen, type ScreenEntry } from "../../types"
import * as paymentChecking from "./payment-checking"
import * as paymentFailed from "./payment-failed"
import * as paymentNothingRecorded from "./payment-nothing-recorded"
import * as sharingWithYourClinic from "./sharing-with-your-clinic"
import * as clinicInvite from "./clinic-invite"
import * as bloodTestChoose from "./blood-test-choose"
import * as bloodTestAddress from "./blood-test-address"
import * as bloodTestTimeAndPay from "./blood-test-time-and-pay"
import * as bloodTestRequested from "./blood-test-requested"
import * as myBookings from "./my-bookings"
import * as moveABooking from "./move-a-booking"
import * as cancelABooking from "./cancel-a-booking"
import * as cancelled from "./cancelled"

export const screens: ScreenEntry[] = [
  screen("care-you-payment-checking", "1282:62275", paymentChecking),
  screen("care-you-payment-failed", "1282:62346", paymentFailed),
  screen("care-you-payment-nothing-recorded", "1282:62415", paymentNothingRecorded),
  screen("care-you-sharing-with-your-clinic", "1282:62483", sharingWithYourClinic),
  screen("care-you-clinic-invite", "1282:62589", clinicInvite),
  screen("care-you-blood-test-choose", "1282:62715", bloodTestChoose),
  screen("care-you-blood-test-address", "1282:62817", bloodTestAddress),
  screen("care-you-blood-test-time-and-pay", "1282:62895", bloodTestTimeAndPay),
  screen("care-you-blood-test-requested", "1282:62984", bloodTestRequested),
  screen("care-you-my-bookings", "1282:63153", myBookings),
  screen("care-you-move-a-booking", "1282:63266", moveABooking),
  screen("care-you-cancel-a-booking", "1282:63382", cancelABooking),
  screen("care-you-cancelled", "1282:63489", cancelled),
]
