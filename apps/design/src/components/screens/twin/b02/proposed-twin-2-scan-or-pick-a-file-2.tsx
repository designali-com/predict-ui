import { ListGroup } from "@workspace/ui/predict/app/list-row"
import { PredictButton } from "@workspace/ui/predict/app/predict-button"

import { CardHeading, ReportRow, ReportsCard, TwinCard, TwinPage } from "./parts"

export const title = "Proposed Twin / 2 Scan or pick a file"

// Figma 1211:11561: Reports with the three saved reports, and under them a
// report marked as someone else's while it waits for their answer: send it to
// family or delete it.
export default function ScanOrPickAFile2() {
  return (
    <TwinPage>
      <ReportsCard />
      <TwinCard>
        <CardHeading title="Someone else’s report" line="Marked as theirs, waiting for their answer" tone="brand" />
        <ListGroup className="w-full">
          <ReportRow lab="Blood report" date={<span className="text-[15px]">Not yours</span>} />
        </ListGroup>
        <p className="text-sm leading-[1.25] text-subtle">Its values are not in your results, your age or your charts.</p>
        <div className="flex w-full gap-2.5">
          <PredictButton variant="accent" className="w-[164px] text-base">
            Send to family
          </PredictButton>
          <PredictButton variant="destructive" className="flex-1">
            Delete it
          </PredictButton>
        </div>
      </TwinCard>
    </TwinPage>
  )
}
