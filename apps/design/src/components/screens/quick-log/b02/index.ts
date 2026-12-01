import { screen, type ScreenEntry } from "../../types"
import * as readingCard from "./reading-card"
import * as symptomCard from "./symptom-card"
import * as exerciseSaved from "./exercise-saved"
import * as moodSaved from "./mood-saved"
import * as moodVeryLow from "./mood-very-low"
import * as savedOffline from "./saved-offline"
import * as podOverAWhitePage from "./pod-over-a-white-page"
import * as podReduceTransparency from "./pod-reduce-transparency"
import * as undone from "./undone"
import * as urgentPage from "./urgent-page"
import * as editALogFromAPastDay from "./edit-a-log-from-a-past-day"
import * as addToAPastDay from "./add-to-a-past-day"
import * as foodCardOnAPastDay from "./food-card-on-a-past-day"
import * as savedToAPastDay from "./saved-to-a-past-day"

export const screens: ScreenEntry[] = [
  screen("quick-log-reading-card", "1096:6806", readingCard),
  screen("quick-log-symptom-card", "1096:6927", symptomCard),
  screen("quick-log-exercise-saved", "1096:7158", exerciseSaved),
  screen("quick-log-mood-saved", "1096:7259", moodSaved),
  screen("quick-log-mood-very-low", "1096:7367", moodVeryLow),
  screen("quick-log-saved-offline", "1096:7481", savedOffline),
  screen("quick-log-pod-over-a-white-page", "1012:5626", podOverAWhitePage),
  screen("quick-log-pod-reduce-transparency", "1096:7946", podReduceTransparency),
  screen("quick-log-undone", "1096:8114", undone),
  screen("quick-log-urgent-page", "1012:6096", urgentPage),
  screen("quick-log-edit-a-log-from-a-past-day", "1096:8223", editALogFromAPastDay),
  screen("quick-log-add-to-a-past-day", "1101:8785", addToAPastDay),
  screen("quick-log-food-card-on-a-past-day", "1101:9175", foodCardOnAPastDay),
  screen("quick-log-saved-to-a-past-day", "1101:9319", savedToAPastDay),
]
