import { screen, type ScreenEntry } from "../../types"
import * as todayTop from "./1-today-top"
import * as dailyBriefOpen from "./2-daily-brief-open"
import * as easeOnInPlace from "./3-ease-on-in-place"
import * as scrolledScore from "./4-scrolled-score-due-now-next-step"
import * as scrolledMetrics from "./5-scrolled-metrics-family-streak"
import * as noReadingsAccess from "./no-readings-access"
import * as noReadingsHomeScale from "./no-readings-home-scale"
import * as exerciseDue from "./exercise-due"
import * as listCardOpen from "./list-card-open"
import * as steadyNightAsks from "./steady-night-asks"
import * as whatMovedMyScore from "./what-moved-my-score"

export const screens: ScreenEntry[] = [
  screen("today-1-today-top", "1101:9820", todayTop),
  screen("today-2-daily-brief-open", "1101:9907", dailyBriefOpen),
  screen("today-3-ease-on-in-place", "1101:10063", easeOnInPlace),
  screen("today-4-scrolled-score-due-now-next-step", "1104:10350", scrolledScore),
  screen("today-5-scrolled-metrics-family-streak", "1109:10580", scrolledMetrics),
  screen("today-no-readings-access", "1109:11329", noReadingsAccess),
  screen("today-no-readings-home-scale", "1111:11654", noReadingsHomeScale),
  screen("today-exercise-due", "1111:11767", exerciseDue),
  screen("today-list-card-open", "1104:10167", listCardOpen),
  screen("today-steady-night-asks", "1111:11929", steadyNightAsks),
  screen("today-what-moved-my-score", "1111:12151", whatMovedMyScore),
]
