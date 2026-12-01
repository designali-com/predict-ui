import { FileTextIcon } from "lucide-react"

import { ListGroup, ListRow } from "@workspace/ui/predict/app/list-row"
import { IconTile } from "@workspace/ui/predict/app/person-avatar"

import { GlassPanel, PanelScene } from "./parts"

export const title = "iPhone 18 Pro - 176"

// Figma 903:2796: Reports on Twin: your three lab reports (Nov, Jun and Jan
// 2026) in the glass panel, with how many markers each has.
const REPORTS = [
  { title: "Report, Nov 2026", markers: 24 },
  { title: "Report, Jun 2026", markers: 22 },
  { title: "Report, Jan 2026", markers: 20 },
]

export default function IPhone18Pro176() {
  return (
    <PanelScene>
      <GlassPanel title="Reports" description="Your lab reports" top={151} height={382}>
        <ListGroup className="gap-[11px]">
          {REPORTS.map((report) => (
            <ListRow
              key={report.title}
              title={report.title}
              meta={`${report.markers} markers`}
              leading={
                <IconTile>
                  <FileTextIcon />
                </IconTile>
              }
            />
          ))}
        </ListGroup>
      </GlassPanel>
    </PanelScene>
  )
}
