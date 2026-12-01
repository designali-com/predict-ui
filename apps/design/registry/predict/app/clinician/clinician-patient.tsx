"use client"

import { TabsContent } from "@workspace/ui/components/tabs"
import {
  ClinicianCard,
  ClinicianDivider,
  ClinicianRow,
  ClinicianTabs,
  ClinicianTabsList,
  ClinicianTabsTrigger,
  ClinicianTitle,
  MetricRow,
  NoteCard,
  StatusChip,
} from "@workspace/ui/predict/app/clinician"
import { BarsGlyph, RangeDotsGlyph } from "@workspace/ui/predict/app/metric-charts"

export function ClinicianPatient() {
  return (
    <div className="flex w-[382px] max-w-full flex-col gap-4 font-app text-foreground">
      <ClinicianTitle>Rohan K.</ClinicianTitle>
      <ClinicianTabs defaultValue="data">
        <ClinicianTabsList>
          <ClinicianTabsTrigger value="overview">Overview</ClinicianTabsTrigger>
          <ClinicianTabsTrigger value="plan">Plan</ClinicianTabsTrigger>
          <ClinicianTabsTrigger value="data">Data</ClinicianTabsTrigger>
        </ClinicianTabsList>
        <TabsContent value="overview">
          <NoteCard title="What Rohan reads">
            Your LDL is a little higher than in March. We will check it again in 12 weeks.
          </NoteCard>
        </TabsContent>
        <TabsContent value="plan">
          <ClinicianCard>
            <ClinicianRow title="Statin, 10 mg" description="Started 2 weeks ago" meta="Edit note" />
          </ClinicianCard>
        </TabsContent>
        <TabsContent value="data">
          <ClinicianCard>
            <ClinicianRow
              title="LDL"
              description="Blood test, 24 Nov"
              meta="102 mg/dL"
              trailing={<StatusChip>Was 88</StatusChip>}
            />
            <ClinicianDivider />
            <MetricRow
              glyph={<RangeDotsGlyph values={[0.4, 0.5, 0.45, 0.6, 0.55, 0.3]} />}
              title="Resting heart rate"
              description="Last night"
              value={58}
              unit="bpm"
            />
            <MetricRow
              glyph={<BarsGlyph values={[0.4, 0.6, 0.5, 0.8, 0.7, 0.9, 0.6, 1]} />}
              title="Hourly heart rate"
              description="Today"
              value={72}
              unit="bpm"
            />
          </ClinicianCard>
        </TabsContent>
      </ClinicianTabs>
    </div>
  )
}
