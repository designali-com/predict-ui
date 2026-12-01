import { FileText, Scale, Watch } from "lucide-react"

import { IconTile, ListGroup, ListRow } from "@workspace/ui/predict/app"
import { Actions, CenteredLayout, DesktopPage, GoodToKnow, ListCard } from "./parts"

export const title = "Start / Sources"

// Figma 903:10364: connected sources (Apple Watch, lab report, home scale) and Add a source.
const SOURCES = [
  { name: "Apple Watch", data: "Sleep, HRV, heart rate", icon: Watch },
  { name: "Lab report", data: "Blood markers", icon: FileText },
  { name: "Home scale", data: "Weight, body fat", icon: Scale },
]

export default function StartSources() {
  return (
    <DesktopPage>
      <CenteredLayout
        top={331}
        title="Where your data comes from"
        lead="Connected sources, most recent first."
        side={
          <GoodToKnow centered>
            When two sources disagree we show you both, and say which we used.
          </GoodToKnow>
        }
      >
        <ListCard>
          <ListGroup divided>
            {SOURCES.map(({ name, data, icon: Icon }) => (
              <ListRow
                key={name}
                leading={
                  <IconTile>
                    <Icon strokeWidth={1.75} />
                  </IconTile>
                }
                title={name}
                meta={data}
              />
            ))}
          </ListGroup>
        </ListCard>
        <Actions primary="Add a source" />
      </CenteredLayout>
    </DesktopPage>
  )
}
