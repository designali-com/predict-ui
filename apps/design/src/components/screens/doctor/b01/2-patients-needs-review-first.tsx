import { ShieldIcon } from "lucide-react"

import { ClinicianRow } from "@workspace/ui/predict/app/clinician"
import { IconTile } from "@workspace/ui/predict/app/person-avatar"

import { APP_ASSETS } from "../../assets"

import { AllPatientsCard, CardList, DoctorCard, DoctorScene, PatientListRow } from "./parts"

export const title = "2 Patients, needs review first"

const patients = [
  { name: "Usha Sethi", facts: "39 · F · 2L · 42 days", tag: "active", src: APP_ASSETS.avatarRohan },
  { name: "Suresh Sharma", facts: "52 · M · 4L · 21 days", tag: "active", src: "/app/doctor/b01/suresh.png" },
  { name: "Anjali Bansal", facts: "48 · F · 2L · 42 days", tag: "Medicine", src: "/app/doctor/b01/anjali.png" },
  { name: "Vivaan Mehta", facts: "35 · M · 4L · 21 days", tag: "completed", src: "/app/doctor/b01/vivaan.png" },
  { name: "Rakesh Kumar", facts: "61 · M · 2L · 30 days", tag: "active" },
]

// Figma 1270:6249: Patients home: Good Morning, Dr. Manoj, all 56 patients with search, no urgent tasks, My patients.
export default function PatientsNeedsReviewFirst() {
  return (
    <DoctorScene header="greeting" top={145}>
      <AllPatientsCard />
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
      <DoctorCard>
        <div className="flex items-center justify-between">
          <h2 className="text-base leading-5 text-foreground">My patients</h2>
          <p className="text-xs leading-4 text-subtle">Active 38</p>
        </div>
        <CardList className="gap-3">
          {patients.map((patient) => (
            <PatientListRow key={patient.name} {...patient} />
          ))}
        </CardList>
      </DoctorCard>
    </DoctorScene>
  )
}
