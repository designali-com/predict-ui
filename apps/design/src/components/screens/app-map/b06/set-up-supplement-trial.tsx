import { SetupDate, SetupPage, SetupSelect } from "./parts"

export const title = "Set up supplement trial"

// Figma 915:12773: "Set up your trial" on Twin: length (28 days), the
// supplement (Vitamin D) and the start date, then "Start trial".
export default function SetUpSupplementTrial() {
  return (
    <SetupPage
      title={
        <>
          Set up
          <br />
          your trial
        </>
      }
      lead="We compare before and after."
      action="Start trial"
    >
      <SetupSelect label="Trial length" options={["14 days", "28 days", "56 days"]} defaultValue="28 days" />
      <SetupSelect label="Supplement" options={["Vitamin D", "Omega-3", "Magnesium", "Predict +"]} defaultValue="Vitamin D" />
      <SetupDate label="Start date" />
    </SetupPage>
  )
}
