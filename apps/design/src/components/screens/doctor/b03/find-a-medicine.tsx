import { Pill } from "lucide-react"

import { DoctorScreen, Panel, PanelTitle, Row, RowGroupLabel, RowList, SearchPill } from "./parts"

export const title = "Find a medicine"

// Figma 1270:46833: New prescription for Rohan, searching "vita": quick picks (repeat last, clinic sets) and matches from the checked list, or add it as typed.

export default function FindAMedicine() {
  return (
    <DoctorScreen top={147}>
      <Panel>
        <PanelTitle title="New prescription" lead="Rohan K. Draft, not seen by the patient." />
        <SearchPill placeholder="Search medicines" defaultValue="vita" />
      </Panel>
      <Panel className="gap-1">
        <RowGroupLabel className="text-sm">Quick</RowGroupLabel>
        <RowList label="Quick" divided className="border-t border-[#dadada] pt-1 dark:border-white/15">
          <Row icon={<Pill aria-hidden="true" />} title="Repeat last for Rohan" description="Vitamin D, 60,000 IU weekly" />
          <Row icon={<Pill aria-hidden="true" />} title="Clinic sets" description="Saved by Mehta Health" />
        </RowList>
      </Panel>
      <Panel className="gap-1">
        <RowList label="Matches" divided>
          <Row icon={<Pill aria-hidden="true" />} title="Vitamin D3" description="Supplement, checked list" meta="Add" chevron={false} />
          <Row icon={<Pill aria-hidden="true" />} title="Vitamin B12" description="Supplement, checked list" meta="Add" chevron={false} />
          <Row
            icon={<Pill aria-hidden="true" />}
            title={'Add "vita" as typed'}
            description="Not in the checked list"
            meta="Add"
            chevron={false}
          />
        </RowList>
      </Panel>
    </DoctorScreen>
  )
}
