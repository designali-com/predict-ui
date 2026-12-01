import { Activity } from "lucide-react"

import { DoctorScreen, Panel, PanelTitle, Row, RowGroupLabel, RowList, SearchPill } from "../b03/parts"

export const title = "Choose an exercise"

// Figma 1270:48349: "Choose an exercise": search the signed library, then Quick picks (repeat last programme, clinic sets, Squat, Row, Plank) and where the physiotherapist's warning shows.

const quick = [
  { title: "Repeat last programme", description: "Squat, Row, Plank" },
  { title: "Clinic sets", description: "Saved by Mehta Health" },
] as const

const exercises = [
  { title: "Squat", description: "Sets and reps" },
  { title: "Row", description: "Sets and reps" },
  { title: "Plank", description: "Sets and hold" },
] as const

export default function ChooseAnExercise() {
  return (
    <DoctorScreen top={147} gap={14}>
      <Panel className="gap-[19px]">
        <PanelTitle title="Choose an exercise" lead="Signed exercises only." />
        <SearchPill placeholder="Search the library" />
      </Panel>
      <Panel className="gap-[19px]">
        <RowGroupLabel className="w-full text-sm">Quick</RowGroupLabel>
        <RowList label="Quick" className="gap-[19px]">
          {quick.map((item) => (
            <Row key={item.title} icon={<Activity aria-hidden="true" />} {...item} />
          ))}
          {exercises.map((item) => (
            <Row key={item.title} icon={<Activity aria-hidden="true" />} meta="Add" chevron={false} {...item} />
          ))}
        </RowList>
        <section className="flex w-full flex-col gap-[19px]">
          <h2 className="text-[17px] leading-[1.2] font-medium text-foreground">When not to do it</h2>
          <p className="text-sm leading-5 text-subtle">
            The physiotherapist&rsquo;s warning for the chosen exercise shows here before you add it.
          </p>
        </section>
      </Panel>
    </DoctorScreen>
  )
}
