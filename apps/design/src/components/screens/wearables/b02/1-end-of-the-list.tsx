import { WearableMetricRow, type WearableMetricGlyph } from "@workspace/ui/predict/health/wearable-metric-row"
import { PredictButton } from "@workspace/ui/predict/app/predict-button"

import { GroupLabel, MetricPage, PageCard } from "./parts"

export const title = "1 End of the list"

// Figma 1278:52783: All metrics scrolled to the end: Glucose and Weight and body
// groups, then Add more.

type Row = { glyph: WearableMetricGlyph; name: string; caption: string; value: string; unit: string }

const GLUCOSE: Row[] = [
  { glyph: "moments", name: "Fasting", caption: "Meter, today 7:10 am", value: "92", unit: "mg/dL" },
  { glyph: "moments", name: "1 h after meal", caption: "Meter, Mon 23 Nov", value: "128", unit: "mg/dL" },
  { glyph: "moments", name: "Any time", caption: "Meter, Sun 22 Nov", value: "96", unit: "mg/dL" },
]

const BODY: Row[] = [
  { glyph: "trend", name: "Weight", caption: "Home scale, Mon 23 Nov", value: "72.4", unit: "kg" },
  { glyph: "methods", name: "Body fat, clinic", caption: "Clinic analyser, 18 Nov", value: "21", unit: "%" },
  { glyph: "methods", name: "Body fat, home scale", caption: "Estimated, Mon 23 Nov", value: "23", unit: "%" },
]

function MetricGroup({ label, rows }: { label: string; rows: Row[] }) {
  return (
    <PageCard>
      <GroupLabel>{label}</GroupLabel>
      <div role="list" className="flex w-full flex-col gap-[19px]">
        {rows.map((row) => (
          <div role="listitem" key={row.name}>
            <WearableMetricRow
              {...row}
              className="h-auto min-h-10 max-w-none rounded-[20px] py-0 bg-transparent dark:bg-transparent [&_.truncate]:whitespace-normal"
            />
          </div>
        ))}
      </div>
    </PageCard>
  )
}

export default function EndOfTheList() {
  return (
    <MetricPage tabs={false} top={120} scrolledTo={199} scrollEdge>
      <MetricGroup label="Glucose" rows={GLUCOSE} />
      <MetricGroup label="Glucose" rows={GLUCOSE} />
      <MetricGroup label="Weight and body" rows={BODY} />
      <PredictButton block className="w-[341px] shrink-0">
        Add more
      </PredictButton>
    </MetricPage>
  )
}
