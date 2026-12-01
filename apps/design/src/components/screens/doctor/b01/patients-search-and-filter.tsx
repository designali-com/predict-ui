"use client"

import { ChoiceChip, ClinicianDivider, ClinicianRow, ClinicianSection, WaitBadge } from "@workspace/ui/predict/app/clinician"
import { ToggleGroup } from "@ui-sdk/react/toggle"

import { AllPatientsCard, CardList, DoctorCard, DoctorScene } from "./parts"

export const title = "Patients: search and filter"

const filters = ["All", "Needs review", "Waiting", "Invited"]

// Figma 1270:8450: Patients searched for "Ro" and filtered to Needs review: 1 of 24, Rohan K. waiting 13 days.
export default function PatientsSearchAndFilter() {
  return (
    <DoctorScene header="greeting" top={145}>
      <AllPatientsCard query="Ro">
        <ToggleGroup aria-label="Show" defaultValue={["needs-review"]} deselectable={false} className="flex flex-wrap gap-1.5">
          {filters.map((filter) => (
            <ChoiceChip
              key={filter}
              value={filter.toLowerCase().replace(" ", "-")}
              className="flex h-7 items-center px-3 py-0"
            >
              {filter}
            </ChoiceChip>
          ))}
        </ToggleGroup>
      </AllPatientsCard>
      <DoctorCard>
        <CardList className="gap-3">
          <ClinicianSection>1 of 24 patients</ClinicianSection>
          <ClinicianDivider className="bg-[#dadada] dark:bg-white/15" />
          <ClinicianRow
            leading={<WaitBadge days={13} />}
            title="Rohan K."
            description="12 Nov report, 1 value waiting. Message today"
          />
        </CardList>
      </DoctorCard>
    </DoctorScene>
  )
}
