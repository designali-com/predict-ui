import { Greeting } from "@workspace/ui/predict/app/body-hero"
import { AppProgress } from "@workspace/ui/predict/app/indicators"
import { PersonAvatar } from "@workspace/ui/predict/app/person-avatar"
import { PredictButton } from "@workspace/ui/predict/app/predict-button"
import { SurfaceCardTitle } from "@workspace/ui/predict/app/surface-card"
import { cn } from "@workspace/ui/lib/utils"

import { APP_ASSETS } from "../../assets"
import { B04_ASSETS, GlowCard, PhonePage } from "./parts"

export const title = "iPhone 18 Pro - 192"

// Figma 905:24027: the family on Today. "Good Morning, Rohan", the Health
// Score card (79/100, +8 this week, a dot grid of the week), the four family
// chips, Invite someone, and Suresh's card: HbA1c above range, his walk at
// 10 minutes, Nudge and Message.

/** Filled dots of the 7 × 4 grid, by column: the rows that are violet. */
const FILLED: number[][] = [[1], [2, 3], [0, 2], [1], [2], [2], [1]]

const FAMILY = [
  { name: "Rohan", relation: "You", src: B04_ASSETS.man },
  { name: "Priya", relation: "Partner", src: B04_ASSETS.woman },
  { name: "Meera", relation: "Mother", src: B04_ASSETS.woman },
  { name: "Suresh", relation: "Father", src: B04_ASSETS.man },
] as const

export default function IPhone18Pro192() {
  return (
    <PhonePage dock="today-menu" header={<Greeting name="Rohan" avatarSrc={APP_ASSETS.avatarRohan} />}>
      <div className="absolute inset-x-[10px] top-[135px] z-10 flex flex-col gap-3">
        <GlowCard className="h-[196px] justify-between p-[30px]">
          <div className="flex flex-col gap-1 ps-4">
            <SurfaceCardTitle className="text-sm leading-5">Health Score</SurfaceCardTitle>
            <p className="text-xs leading-none text-foreground">Thu 12 Nov · 9:30 am</p>
          </div>
          <div className="flex items-end justify-between">
            <p className="flex flex-col text-foreground">
              <span className="text-2xl leading-8 font-medium tabular-nums">79/100</span>
              <span className="-mt-1 text-xs leading-5">+8 this week</span>
            </p>
            <WeekDots />
          </div>
        </GlowCard>

        <ul className="grid grid-cols-2 gap-x-[7px] gap-y-2.5">
          {FAMILY.map((person) => (
            <li key={person.name}>
              <GlowCard className="flex-row items-center gap-3 py-2 ps-3.5 pe-5">
                <PersonAvatar name={person.name} src={person.src} />
                <span className="flex flex-1 items-center justify-between text-foreground">
                  <span className="text-base leading-5">{person.name}</span>
                  <span className="text-xs leading-5">{person.relation}</span>
                </span>
              </GlowCard>
            </li>
          ))}
        </ul>

        <PredictButton block>Invite someone</PredictButton>

        <GlowCard className="mt-[11px] h-[197px] gap-0 px-4 pt-4 pb-4">
          <div className="flex gap-2.5">
            <img src={B04_ASSETS.suresh} alt="Suresh" width={57} height={57} className="size-[57px] rounded-full" />
            <div className="flex flex-col gap-1">
              <p className="text-sm leading-5 font-medium text-foreground">Suresh · HbA1c above range</p>
              <p className="text-xs leading-4 text-foreground">Up from 7.1 in June. He also missed yesterday&apos;s walk.</p>
            </div>
          </div>
          <AppProgress value={41.5} aria-label="Walk, 10 minutes" className="mt-[19px]" />
          <div className="mt-1 flex justify-between text-xs leading-4 text-foreground">
            <span>Walk</span>
            <span>10 Minutes</span>
          </div>
          <div className="mt-auto flex justify-between">
            <PredictButton size="sm" className="px-5 text-base">
              Nudge
            </PredictButton>
            <PredictButton size="sm" variant="soft" className="px-5">
              Message
            </PredictButton>
          </div>
        </GlowCard>
      </div>
    </PhonePage>
  )
}

/** The week as a 7 × 4 grid of dots, the days that counted in violet. */
function WeekDots() {
  return (
    <div aria-hidden="true" className="grid grid-flow-col grid-cols-7 grid-rows-4 gap-[4.5px]">
      {FILLED.flatMap((rows, column) =>
        [0, 1, 2, 3].map((row) => (
          <span
            key={`${column}-${row}`}
            className={cn(
              "size-[14.9px] rounded-full",
              rows.includes(row) ? "bg-brand dark:bg-primary" : "bg-black/15 dark:bg-white/15"
            )}
          />
        ))
      )}
    </div>
  )
}
