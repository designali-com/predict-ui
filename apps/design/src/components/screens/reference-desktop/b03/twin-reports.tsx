import { FileText } from "lucide-react"

import { IconTile, ListGroup, ListRow } from "@workspace/ui/predict/app"
import { DesktopPage, GoodToKnow, ListCard, WideLayout } from "./parts"

export const title = "Twin / Reports"

// Figma 903:11539: the list of lab reports (Nov, Jun, Jan 2026) with their marker counts.
const REPORTS = [
  { name: "Report, Nov 2026", markers: "24 markers" },
  { name: "Report, Jun 2026", markers: "22 markers" },
  { name: "Report, Jan 2026", markers: "20 markers" },
]

export default function TwinReports() {
  return (
    <DesktopPage>
      <WideLayout
        title="Reports"
        lead="Your lab reports"
        side={<GoodToKnow>Placeholder content for design review. Values are examples.</GoodToKnow>}
      >
        <ListCard>
          <ListGroup divided>
            {REPORTS.map((report) => (
              <ListRow
                key={report.name}
                leading={
                  <IconTile>
                    <FileText strokeWidth={1.75} />
                  </IconTile>
                }
                title={report.name}
                meta={report.markers}
              />
            ))}
          </ListGroup>
        </ListCard>
      </WideLayout>
    </DesktopPage>
  )
}
