import { ListGroup } from "@workspace/ui/predict/app/list-row"
import { IconTile } from "@workspace/ui/predict/app/person-avatar"
import { ChevronRightIcon } from "@workspace/ui/predict/app/icons"
import {
  PlanCalendarIcon,
  PlanCutleryIcon,
  PlanPersonIcon,
  PlanPillIcon,
  PlanPulseIcon,
  PlanSparkIcon,
  PlanTile,
} from "@workspace/ui/predict/app/plans"

import { LoadingBar, PlansCard, PlansHeader, PlansScene } from "./parts"

export const title = "Opening Plans"

const ROWS = [
  { Icon: PlanPersonIcon, chevron: true },
  { Icon: PlanCalendarIcon, chevron: true },
  { Icon: PlanCutleryIcon, chevron: true },
  { Icon: PlanPulseIcon, chevron: true },
  { Icon: PlanPillIcon, chevron: true },
  { Icon: PlanPillIcon, chevron: true },
  { Icon: PlanSparkIcon, chevron: false },
]

// Figma 1278:56434: Plans while it opens, the header in place and loading bars where the due card and the plans will be.
export default function OpeningPlans() {
  return (
    <PlansScene>
      <PlansCard aria-busy="true">
        <PlansHeader />
        <PlanTile padding="lg" aria-label="Loading what is due">
          <LoadingBar className="h-3 w-[70px] bg-background" />
          <LoadingBar className="h-3 w-[110px] bg-background" />
          <LoadingBar className="h-3 w-[240px] bg-background" />
          <span aria-hidden="true" className="block h-12 w-full rounded-full bg-background" />
        </PlanTile>
        <ListGroup aria-label="Loading plans">
          {ROWS.map(({ Icon, chevron }, index) => (
            <div key={index} role="listitem" className="flex w-full items-center gap-3 px-2 py-1">
              <IconTile>
                <Icon />
              </IconTile>
              <span className="flex min-w-0 flex-1 flex-col gap-2.5">
                <LoadingBar className="h-2.5 w-[130px] bg-lavender dark:bg-white/10" />
                <LoadingBar className="h-2.5 w-[170px] bg-lavender dark:bg-white/10" />
              </span>
              {chevron ? <ChevronRightIcon className="shrink-0 text-faint" /> : null}
            </div>
          ))}
        </ListGroup>
      </PlansCard>
    </PlansScene>
  )
}
