import { SetupDate, SetupPage, SetupSelect } from "./parts"

export const title = "Set up GLP-1 support"

// Figma 915:12532: "Start GLP-1 support" on Twin: the medicine, the injection
// day (Sunday) and the start date, then "Continue".
export default function SetUpGlp1Support() {
  return (
    <SetupPage title="Start GLP-1 support" lead="Tell us about your treatment." action="Continue">
      <SetupSelect label="Medicine" options={["Medicine", "Semaglutide", "Tirzepatide"]} defaultValue="Medicine" />
      <SetupSelect
        label="Injection day"
        options={["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"]}
        defaultValue="Sunday"
      />
      <SetupDate label="Start date" />
    </SetupPage>
  )
}
