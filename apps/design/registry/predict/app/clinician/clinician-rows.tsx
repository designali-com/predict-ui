"use client"

import { ClockIcon } from "@workspace/ui/predict/app/icons"
import {
  ClinicianCard,
  ClinicianDivider,
  ClinicianRow,
  ClinicianSection,
} from "@workspace/ui/predict/app/clinician"
import { IconTile } from "@workspace/ui/predict/app/person-avatar"

export function ClinicianRows() {
  return (
    <ClinicianCard className="w-[382px] max-w-full font-app">
      <ClinicianSection>Today</ClinicianSection>
      <ClinicianRow
        leading={
          <IconTile tone="white">
            <ClockIcon />
          </IconTile>
        }
        title="Kabir M."
        description="Waiting for a reply"
        meta="Message"
      />
      <ClinicianDivider />
      <ClinicianRow title="Visit notes" description="Only you can see these" static />
      <ClinicianDivider />
      <ClinicianRow title="Shared with family" description="Asha can see the plan" chevron={false} />
    </ClinicianCard>
  )
}
