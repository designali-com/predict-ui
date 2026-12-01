import { DoctorScreen, MainAction, Panel, PanelTitle, WordsCard } from "./parts"

export const title = "Page for your visit"

// Figma 1270:46394: The page Rohan shared before Thu, 3 Dec: what changed, his next step, his medicines, and "Message Rohan".

export default function PageForYourVisit() {
  return (
    <DoctorScreen>
      <Panel>
        <PanelTitle
          title="Page for your visit"
          lead="Shared by Rohan K. Before Thu, 3 Dec. Their own summary, not a diagnosis. If they stop sharing, this page stays as it was."
        />
        <WordsCard title="What changed">
          From your 12 Nov report, Apollo Diagnostics: 24 markers, 22 in your lab&apos;s range, 1 above (LDL 102
          mg/dL), 1 waiting (ferritin 88, unit unclear). Vitamin D was 18 ng/mL in Jun 2026, 31 in Nov 2026.
        </WordsCard>
        <WordsCard title="My next step">Ask Dr. Mehta about LDL, Thu 3 Dec</WordsCard>
        <WordsCard title="Medicines">
          Vitamin D, 60,000 IU weekly, prescribed by Dr. Mehta. Magnesium, started by Rohan. GLP-1, started by
          Rohan, week 2.
        </WordsCard>
        <MainAction>Message Rohan</MainAction>
      </Panel>
    </DoctorScreen>
  )
}
