import { FieldText, SetupDate, SetupPage, SetupSelect } from "./parts"

export const title = "Set up your trial"

const LENGTHS = [
  { value: "14", label: <FieldText value="14 days" hint="trial length" /> },
  { value: "28", label: <FieldText value="28 days" hint="trial length" /> },
  { value: "56", label: <FieldText value="56 days" hint="trial length" /> },
]

const SUPPLEMENTS = [
  { value: "magnesium", label: <FieldText value="Magnesium" hint="you added it" /> },
  { value: "vitamin-d", label: <FieldText value="Vitamin D" /> },
  { value: "omega-3", label: <FieldText value="Omega-3" /> },
]

const RESULTS = [
  { value: "sleep", label: <FieldText value="Total sleep" hint="main result, your watch" /> },
  { value: "hrv", label: <FieldText value="Heart rate variability" hint="your watch" /> },
  { value: "resting-hr", label: <FieldText value="Resting heart rate" hint="your watch" /> },
]

// Figma 1278:57467: Set up your trial, filled in for a 28-day magnesium trial from today, judged on total sleep.
export default function SetUpYourTrial() {
  return (
    <SetupPage
      title={
        <>
          Set up
          <br />
          your trial
        </>
      }
      lead="Filled in for you. Change what is wrong."
      note="Judged against your nights before it."
      action="Start trial"
    >
      <SetupSelect label="Trial length" options={LENGTHS} defaultValue="28" />
      <SetupSelect label="Supplement" options={SUPPLEMENTS} defaultValue="magnesium" />
      <SetupDate label="Start date" value="25 Nov 2026" hint="starts today" />
      <SetupSelect label="Main result" options={RESULTS} defaultValue="sleep" />
    </SetupPage>
  )
}
