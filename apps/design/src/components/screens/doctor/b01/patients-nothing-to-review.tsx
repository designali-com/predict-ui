import { ShieldIcon, UserRoundIcon } from "lucide-react"

import { ClinicianRow, ClinicianSection, WaitBadge } from "@workspace/ui/predict/app/clinician"
import { IconTile } from "@workspace/ui/predict/app/person-avatar"

import { AllPatientsCard, CardList, DoctorCard, DoctorScene } from "./parts"

export const title = "Patients: nothing to review"

// Figma 1270:43307: Patients with nothing to review: no urgent tasks, Priya waiting on a test, Rohan and Kabir seen lately.
export default function PatientsNothingToReview() {
  return (
    <DoctorScene header="greeting" top={145}>
      <AllPatientsCard placeholder="Search by name" />
      <DoctorCard className="py-5">
        <CardList>
          <ClinicianRow
            static
            leading={
              <IconTile>
                <ShieldIcon strokeWidth={1.75} />
              </IconTile>
            }
            title="Urgent tasks"
            description="None in your inbox"
            className="py-0"
          />
        </CardList>
      </DoctorCard>
      <DoctorCard className="gap-1.5">
        <CardList>
          <ClinicianSection>Needs review, 0</ClinicianSection>
          <ClinicianRow
            static
            title="No one is waiting on you"
            description="This is about your list, not their health."
          />
          <ClinicianSection>Waiting on the patient, 1</ClinicianSection>
          <ClinicianRow leading={<WaitBadge days={16} />} title="Priya S." description="Awaiting test" />
          <ClinicianSection>Seen lately</ClinicianSection>
          <ClinicianRow
            leading={
              <IconTile>
                <UserRoundIcon strokeWidth={1.75} />
              </IconTile>
            }
            title="Rohan K."
            description="Reviewed by you"
            meta="25 Nov"
          />
          <ClinicianRow
            leading={
              <IconTile>
                <UserRoundIcon strokeWidth={1.75} />
              </IconTile>
            }
            title="Kabir M."
            description="Message answered"
            meta="25 Nov"
          />
        </CardList>
      </DoctorCard>
    </DoctorScene>
  )
}
