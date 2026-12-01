import { ArrowUpRightIcon, FileTextIcon } from "lucide-react"
import { IconTile, ListGroup, ListRow, SurfaceCard } from "@workspace/ui/predict/app"

import { TwinPage } from "./parts"

export const title = "Lab reports list"

// Figma 915:11265: the lab reports list on Twin: three reports (Nov, Jun and Jan 2026) with how many markers each has.

const reports = [
  { title: "Report, Nov 2026", markers: 24 },
  { title: "Report, Jun 2026", markers: 22 },
  { title: "Report, Jan 2026", markers: 20 },
]

export default function LabReportsList() {
  return (
    <TwinPage>
      <SurfaceCard
        padding="none"
        className="absolute top-[151px] left-[11px] h-[382px] w-[381px] gap-10 px-[23px] py-[30px]"
      >
        <div className="flex items-start justify-between px-[7px]">
          <div className="flex flex-col gap-1.5">
            <h1 className="text-[21px] leading-6 font-normal text-foreground">Reports</h1>
            <p className="text-xs leading-none text-foreground">Your lab reports</p>
          </div>
          <ArrowUpRightIcon aria-hidden="true" className="size-6 text-foreground" strokeWidth={1.25} />
        </div>
        <ListGroup className="gap-[11px]">
          {reports.map((report) => (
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
      </SurfaceCard>
    </TwinPage>
  )
}
