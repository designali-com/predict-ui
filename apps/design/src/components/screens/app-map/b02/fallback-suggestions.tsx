import { GaugeIcon, PlusIcon, ShieldIcon } from "lucide-react"
import {
  BackButton,
  IconTile,
  ListGroup,
  ListRow,
  StatusBar,
  SurfaceCard,
  VioletBackdrop,
} from "@workspace/ui/predict/app"

import { Screen } from "../../screen"

export const title = "Fallback suggestions"

// Figma 915:7444: other ways to measure when data is missing: a home scale, a reading by hand or a clinic analyser, and a note.

const ways = [
  { title: "Use a home scale", meta: "Body fat", Icon: GaugeIcon },
  { title: "Add a reading", meta: "By hand", Icon: PlusIcon },
  { title: "Visit a clinic", meta: "Analyser", Icon: ShieldIcon },
]

export default function FallbackSuggestions() {
  return (
    <Screen>
      <VioletBackdrop variant="fade" fadeHeight={114} />
      <StatusBar />
      <div className="flex flex-col items-start gap-4 px-2.5 pt-12 pb-6">
        <BackButton />
        <h1 className="text-[30px] leading-9 font-medium text-foreground">Other ways to measure</h1>
        <p className="text-[15px] leading-[21px] text-subtle">When data is missing</p>
        <SurfaceCard tone="lavender" padding="none" className="w-full p-2">
          <ListGroup divided className="divide-[#dadada] dark:divide-white/10">
            {ways.map(({ title, meta, Icon }) => (
              <ListRow
                key={title}
                title={title}
                meta={meta}
                leading={
                  <IconTile>
                    <Icon />
                  </IconTile>
                }
              />
            ))}
          </ListGroup>
        </SurfaceCard>
        <SurfaceCard tone="lavender" padding="md" className="w-full gap-1.5">
          <h2 className="text-[15px] leading-[1.25] font-medium text-brand dark:text-primary">Good to know</h2>
          <p className="text-sm leading-5 text-foreground">
            Placeholder content for design review. Values are examples.
          </p>
        </SurfaceCard>
      </div>
    </Screen>
  )
}
