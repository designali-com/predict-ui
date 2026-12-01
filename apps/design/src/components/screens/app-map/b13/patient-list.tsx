import { PredictButton, SurfaceCard } from "@workspace/ui/predict/app"

import { FlowPage, GoodToKnow } from "./parts"

export const title = "Patient list"

// Figma 915:11552: the doctor's patient list on the phone: 24 active, a table of
// name, last visit and status, the placeholder note and Add patient.

const PATIENTS = [
  { name: "Shivam K.", visit: "12 Nov", status: "Report ready" },
  { name: "Priya S.", visit: "09 Nov", status: "Awaiting test" },
  { name: "Rahul M.", visit: "02 Nov", status: "Review needed" },
  { name: "Anita D.", visit: "28 Oct", status: "Stable" },
]

export default function PatientList() {
  return (
    <FlowPage title="Patients" lead="24 active" back={false}>
      <SurfaceCard tone="lavender" padding="none" className="w-full p-2">
        <table className="w-full table-fixed border-collapse text-start">
          <thead>
            <tr className="border-b border-[#dadada] text-xs leading-none text-subtle dark:border-white/10">
              <th scope="col" className="px-3 py-2.5 text-start font-normal">Name</th>
              <th scope="col" className="px-3 py-2.5 text-start font-normal">Last visit</th>
              <th scope="col" className="px-3 py-2.5 text-start font-normal">Status</th>
            </tr>
          </thead>
          <tbody>
            {PATIENTS.map((patient) => (
              <tr key={patient.name} className="border-b border-[#dadada] text-[15px] leading-none last:border-0 dark:border-white/10">
                <th scope="row" className="px-3 py-3.5 text-start font-medium text-foreground">{patient.name}</th>
                <td className="px-3 py-3.5 text-subtle">{patient.visit}</td>
                <td className="px-3 py-3.5 whitespace-nowrap text-subtle">{patient.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </SurfaceCard>
      <GoodToKnow radius="lg" glow>
        Placeholder content for design review. Values are examples.
      </GoodToKnow>
      <PredictButton block>Add patient</PredictButton>
    </FlowPage>
  )
}
