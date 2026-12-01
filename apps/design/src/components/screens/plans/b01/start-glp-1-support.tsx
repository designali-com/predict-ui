import { FieldText, SetupDate, SetupPage, SetupSelect } from "./parts"

export const title = "Start GLP-1 support"

const MEDICINES = [
  { value: "unset", label: <FieldText value="Medicine" hint="choose from a list" /> },
  { value: "semaglutide", label: <FieldText value="Semaglutide" /> },
  { value: "tirzepatide", label: <FieldText value="Tirzepatide" /> },
  { value: "liraglutide", label: <FieldText value="Liraglutide" /> },
]

const DAYS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"].map((day) => ({
  value: day.toLowerCase(),
  label: <FieldText value={day} hint="dose day" />,
}))

const PRESCRIBED = [
  { value: "unset", label: <FieldText value="Prescribed by a doctor?" hint="choose" /> },
  { value: "yes", label: <FieldText value="Yes, by a doctor" /> },
  { value: "no", label: <FieldText value="No" /> },
]

// Figma 1278:57566: Start GLP-1 support, copied from the prescription: medicine, dose day, first dose, prescribed or not.
export default function StartGlp1Support() {
  return (
    <SetupPage
      title="Start GLP-1 support"
      lead="Copy it from your prescription."
      note="Predict never suggests or checks a dose."
      action="Continue"
    >
      <SetupSelect label="Medicine" options={MEDICINES} defaultValue="unset" />
      <SetupSelect label="Dose day" options={DAYS} defaultValue="sunday" />
      <SetupDate label="First dose" hint="first dose" />
      <SetupSelect label="Prescribed by a doctor" options={PRESCRIBED} defaultValue="unset" />
    </SetupPage>
  )
}
