import { Activity, Pill, Utensils } from "lucide-react"

import { DoctorScreen, Panel, PatientHeader, Row, RowGroupLabel, RowList } from "./parts"

export const title = "Patient, Plan"

// Figma 1270:46547: Rohan's Plan tab: medicines, exercise and nutrition to open, and who started each item on his lists.

export default function PatientPlan() {
  return (
    <DoctorScreen top={141}>
      <PatientHeader tab="plan" />
      <Panel>
        <RowList label="Plan" className="gap-3">
          <Row icon={<Pill aria-hidden="true" />} title="Medicines and supplements" description="3 active" meta="Open" />
          <Row icon={<Activity aria-hidden="true" />} title="Exercise" description="2 of 3 done this week" meta="Open" />
          <Row
            icon={<Utensils aria-hidden="true" />}
            title="Nutrition"
            description="Day 4. 52 of 110 g after lunch"
            meta="Open"
          />
        </RowList>
      </Panel>
      <Panel>
        <RowGroupLabel>On Rohan&rsquo;s lists, and who started each</RowGroupLabel>
        <RowList label="On Rohan's lists" className="gap-3">
          <Row static title="Vitamin D" description="60,000 IU weekly, prescribed by Dr. Mehta" />
          <Row static title="Magnesium" description="Started by Rohan" />
          <Row static title="GLP-1" description="Started by Rohan, week 2" />
        </RowList>
      </Panel>
    </DoctorScreen>
  )
}
