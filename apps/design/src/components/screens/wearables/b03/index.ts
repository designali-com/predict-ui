import { screen, type ScreenEntry } from "../../types"
import * as veryHighCall112 from "./very-high-call-112"
import * as clinicAnalyser from "./clinic-analyser"
import * as dxa from "./dxa"
import * as connectADevice from "./1-connect-a-device"
import * as whatPredictReads from "./2-what-predict-reads"
import * as systemPermission from "./3-system-permission"
import * as connected from "./4-connected"
import * as deniedOrNothingThere from "./denied-or-nothing-there"
import * as notInstalledAndroid from "./not-installed-android"
import * as syncFailed from "./sync-failed"
import * as noDevice from "./no-device"
import * as howThisIsUsed from "./how-this-is-used"
import * as under18 from "./under-18"

export const screens: ScreenEntry[] = [
  screen("wearables-very-high-call-112", "1278:54048", veryHighCall112),
  screen("wearables-clinic-analyser", "1278:54139", clinicAnalyser),
  screen("wearables-dxa", "1278:54309", dxa),
  screen("wearables-1-connect-a-device", "957:1306", connectADevice),
  screen("wearables-2-what-predict-reads", "1278:54832", whatPredictReads),
  screen("wearables-3-system-permission", "1278:54975", systemPermission),
  screen("wearables-4-connected", "1278:55053", connected),
  screen("wearables-denied-or-nothing-there", "1278:55133", deniedOrNothingThere),
  screen("wearables-not-installed-android", "1278:55165", notInstalledAndroid),
  screen("wearables-sync-failed", "1278:55197", syncFailed),
  screen("wearables-no-device", "1278:55229", noDevice),
  screen("wearables-how-this-is-used", "1278:55280", howThisIsUsed),
  screen("wearables-under-18", "1278:55372", under18),
]
