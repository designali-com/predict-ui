import { PersonAvatar, PredictButton } from "@workspace/ui/predict/app"
import { cn } from "@workspace/ui/lib/utils"

import { GlassPanel, MenuPage, PEOPLE } from "./parts"

export const title = "iPhone 18 Pro - 192"

// Figma 917:981: the family home with the menu open: Health Score 79/100 (+8
// this week) beside a grid of dots, Rohan, Priya, Meera and Suresh, Invite
// someone, and Suresh's HbA1c above range with his walk, Nudge and Message.

/** Which dots of the 7 × 4 grid are filled, row by row. */
const DOTS = ["0010000", "1001001", "0110110", "0100000"]

function DotGrid() {
  return (
    <div className="grid grid-cols-7 gap-[4.46px]" role="img" aria-label="Health score days this month">
      {DOTS.join("")
        .split("")
        .map((on, index) => (
          <span
            key={index}
            className={cn(
              "size-[14.886px] rounded-full",
              on === "1" ? "bg-brand dark:bg-primary" : "bg-[#dadada] dark:bg-white/15"
            )}
          />
        ))}
    </div>
  )
}

const PEOPLE_CHIPS = [
  { name: "Rohan", relation: "You", src: PEOPLE.man, left: 12, top: 341 },
  { name: "Priya", relation: "Partner", src: PEOPLE.woman, left: 205, top: 341 },
  { name: "Meera", relation: "Mother", src: PEOPLE.woman, left: 12, top: 407 },
  { name: "Suresh", relation: "Father", src: PEOPLE.man, left: 205, top: 407 },
]

export default function IPhone18Pro192() {
  return (
    <MenuPage>
      <GlassPanel className="top-[135px] left-[10.5px] h-[196px] w-[381px] justify-between p-[30px]">
        <header className="flex flex-col gap-1 px-4">
          <h2 className="text-sm leading-5 text-foreground">Health Score</h2>
          <p className="text-xs leading-4 text-foreground">Thu 12 Nov · 9:30 am</p>
        </header>
        <div className="flex items-end justify-between">
          <p className="flex flex-col text-foreground">
            <span className="text-2xl leading-8 font-medium tabular-nums">79/100</span>
            <span className="-mt-1 text-xs leading-5">+8 this week</span>
          </p>
          <DotGrid />
        </div>
      </GlassPanel>

      {PEOPLE_CHIPS.map((person) => (
        <GlassPanel
          key={person.name}
          className="w-[186px] px-3.5 py-2"
          style={{ left: person.left, top: person.top }}
        >
          <button
            type="button"
            className="flex w-full items-center gap-3 rounded-full text-foreground outline-none focus-visible:ring-2 focus-visible:ring-brand/40"
          >
            <PersonAvatar name={person.name} src={person.src} size="md" />
            <span className="flex flex-1 items-center justify-between pe-3 leading-5">
              <span className="text-base">{person.name}</span>
              <span className="text-xs">{person.relation}</span>
            </span>
          </button>
        </GlassPanel>
      ))}

      <PredictButton className="absolute top-[474px] left-2.5 z-20 w-[382px]">Invite someone</PredictButton>

      <GlassPanel className="top-[533px] left-[10.5px] h-[197px] w-[381px] gap-0 px-4 pt-[15px] pb-4">
        <div className="flex items-start gap-2.5">
          <PersonAvatar name="Suresh" src={PEOPLE.sureshLarge} className="size-[57px]" />
          <div className="flex flex-col gap-1 pt-px text-foreground">
            <h2 className="text-sm leading-5 font-medium">Suresh · HbA1c above range</h2>
            <p className="text-xs leading-4">Up from 7.1 in June. He also missed yesterday&apos;s walk.</p>
          </div>
        </div>
        <div
          role="progressbar"
          aria-label="Walk"
          aria-valuenow={10}
          aria-valuemin={0}
          aria-valuemax={24}
          className="mt-[19px] h-2 w-full overflow-hidden rounded-full bg-[#dedede] shadow-[inset_0_-1px_8px_rgb(0_0_0/0.1)] dark:bg-white/15"
        >
          <span className="block h-full w-[41.5%] bg-brand dark:bg-primary" />
        </div>
        <div className="mt-1 flex justify-between text-xs leading-4 text-foreground">
          <span>Walk</span>
          <span>10 Minutes</span>
        </div>
        <div className="mt-auto flex items-center justify-between">
          <PredictButton size="sm" className="h-9 px-5 text-base">
            Nudge
          </PredictButton>
          <PredictButton size="sm" variant="soft" className="h-9 px-5">
            Message
          </PredictButton>
        </div>
      </GlassPanel>
    </MenuPage>
  )
}
