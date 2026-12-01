import { DoctorPage, GoodToKnow, PrimaryAction, TableCard } from "./parts"

export const title = "Doctor dashboard / Patient list"

// Figma 903:22409: the doctor's 24 active patients, a table of name, last visit and status, then "Add patient".
export default function DoctorDashboardPatientList() {
  return (
    <DoctorPage active="patients" title="Patients" lead="24 active" aside={<GoodToKnow />}>
      <TableCard
        label="Patients"
        columns={["Name", "Last visit", "Status"]}
        rows={[
          ["Shivam K.", "12 Nov", "Report ready"],
          ["Priya S.", "09 Nov", "Awaiting test"],
          ["Rahul M.", "02 Nov", "Review needed"],
          ["Anita D.", "28 Oct", "Stable"],
        ]}
      />
      <div>
        <PrimaryAction>Add patient</PrimaryAction>
      </div>
    </DoctorPage>
  )
}
