import { screen, type ScreenEntry } from "../../types"
import * as signIn from "./1-clinician-sign-in"
import * as patients from "./2-patients-needs-review-first"
import * as overview from "./3-patient-overview"
import * as report from "./4-report"
import * as markAsReviewed from "./5-mark-as-reviewed"
import * as reviewed from "./6-reviewed"
import * as data from "./7-patient-data"
import * as metricPage from "./8-metric-page"
import * as afterVisitNote from "./after-visit-note"
import * as messagesNotAgreed from "./messages-not-agreed-yet"
import * as noClinicRole from "./sign-in-no-clinic-role"
import * as searchAndFilter from "./patients-search-and-filter"
import * as nothingToReview from "./patients-nothing-to-review"

export const screens: ScreenEntry[] = [
  screen("doctor-1-clinician-sign-in", "1258:58102", signIn),
  screen("doctor-2-patients-needs-review-first", "1270:6249", patients),
  screen("doctor-3-patient-overview", "1270:6639", overview),
  screen("doctor-4-report", "1270:6986", report),
  screen("doctor-5-mark-as-reviewed", "1270:7141", markAsReviewed),
  screen("doctor-6-reviewed", "1270:7392", reviewed),
  screen("doctor-7-patient-data", "1270:7507", data),
  screen("doctor-8-metric-page", "1270:7840", metricPage),
  screen("doctor-after-visit-note", "1270:7974", afterVisitNote),
  screen("doctor-messages-not-agreed-yet", "1270:8073", messagesNotAgreed),
  screen("doctor-sign-in-no-clinic-role", "1270:8236", noClinicRole),
  screen("doctor-patients-search-and-filter", "1270:8450", searchAndFilter),
  screen("doctor-patients-nothing-to-review", "1270:43307", nothingToReview),
]
