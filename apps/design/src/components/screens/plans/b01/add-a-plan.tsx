import { ListGroup, ListRow } from "@workspace/ui/predict/app/list-row"
import { IconTile } from "@workspace/ui/predict/app/person-avatar"
import {
  PlanCutleryIcon,
  PlanPersonIcon,
  PlanPillIcon,
  PlanSparkIcon,
} from "@workspace/ui/predict/app/plans"

import { DueNowTile, PlansCard, PlansHeader, PlansScene, PlansSheet } from "./parts"

export const title = "Add a plan"

const KINDS = [
  { Icon: PlanCutleryIcon, title: "Nutrition", description: "From your profile", meta: "Set up" },
  { Icon: PlanSparkIcon, title: "Supplement trial", description: "Something no doctor prescribed", meta: "Set up" },
  { Icon: PlanPillIcon, title: "GLP-1 support", description: "If you are on one", meta: "Set up" },
  { Icon: PlanPersonIcon, title: "Ask my doctor", description: "They can set one", meta: "Message" },
  { Icon: PlanSparkIcon, title: "Predict +", description: "A product we sell", meta: "See" },
] as const

// Figma 1278:57085: the Add a plan sheet over Plans home: nutrition, a supplement trial, GLP-1 support, ask my doctor, Predict +.
export default function AddAPlan() {
  return (
    <PlansScene dock={false}>
      <PlansCard>
        <PlansHeader />
        <DueNowTile />
      </PlansCard>
      <PlansSheet label="Add a plan" title="Add a plan" height={686}>
        <ListGroup className="w-full">
          {KINDS.map(({ Icon, title, description, meta }) => (
            <ListRow
              key={title}
              leading={
                <IconTile>
                  <Icon />
                </IconTile>
              }
              title={title}
              description={description}
              meta={meta}
            />
          ))}
        </ListGroup>
      </PlansSheet>
    </PlansScene>
  )
}
