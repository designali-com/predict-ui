"use client"

import * as React from "react"
import { Activity, Pill } from "lucide-react"

import { cn } from "@workspace/ui/lib/utils"
import { ChoiceChip, ChoiceGroup } from "@workspace/ui/predict/app/clinician"

import {
  MainAction,
  Panel,
  PanelTitle,
  PillField,
  Row,
  RowList,
  SoftAction,
  SwitchRow,
  WordsCard,
} from "../b03/parts"

// Shared parts of this batch: the prescription and exercise drafts, the
// exercise programme, the nutrition summary, and multi-choice pills. Page
// chrome, panels, rows, fields, sheets and toasts come from batch b03.

/** "Draft · Rohan K. Not seen by the patient until you issue it." with one item, a note and Issue / Save. */
function DraftPanel({
  item,
  allergies = false,
}: {
  item: React.ReactNode
  /** Show the "Asked about allergies" switch and the interactions line (medicines). */
  allergies?: boolean
}) {
  return (
    <Panel className={allergies ? "gap-3" : "gap-[19px]"}>
      <PanelTitle title="Draft" lead="Rohan K. Not seen by the patient until you issue it." />
      <div role="list" aria-label="In this draft" className="w-full">
        {item}
      </div>
      <SoftAction>Add another</SoftAction>
      {allergies ? (
        <SwitchRow
          title="Asked about allergies"
          description="Including ones recorded at other clinics"
          defaultChecked
        />
      ) : null}
      <PillField label="Note for the patient (optional)" placeholder="Note" className="w-full [&_input]:h-[52px]" />
      {allergies ? (
        <p className="w-full text-sm leading-[1.25] text-foreground">
          Predict does not check interactions or allergies.
        </p>
      ) : null}
      <MainAction>Issue to patient</MainAction>
      <SoftAction>Save draft</SoftAction>
    </Panel>
  )
}

/** The Vitamin B12 item of a medicine draft. */
function VitaminB12DraftRow() {
  return (
    <Row
      icon={<Pill aria-hidden="true" />}
      title="Vitamin B12"
      description="Dose as entered, Sun, 08:30, ongoing"
      meta="Edit"
    />
  )
}

/** "Exercise · Assigned this week": Squat, Row, Plank, the pain note and "Assign exercise". */
function ExerciseProgrammePanel() {
  const exercises = [
    ["Squat", "3 x 8. Done"],
    ["Row", "3 x 10. Done"],
    ["Plank", "3 x 40 s. Not ticked"],
  ] as const
  return (
    <Panel className="gap-[19px]">
      <PanelTitle title="Exercise" lead="Rohan K. Assigned this week." />
      <RowList label="Assigned this week" divided className="gap-[19px]">
        {exercises.map(([name, status]) => (
          <Row
            key={name}
            icon={<Activity aria-hidden="true" />}
            title={name}
            description={status}
            meta="Stop"
            chevron={false}
          />
        ))}
      </RowList>
      <section className="flex w-full flex-col gap-[19px]">
        <h2 className="text-[17px] leading-[1.2] font-medium text-foreground">Pain, as Rohan wrote it</h2>
        <p className="text-sm leading-5 text-subtle">
          Scores from 0 to 10 are listed under each exercise, oldest first. Predict does not flag any score.
        </p>
      </section>
      <MainAction>Assign exercise</MainAction>
    </Panel>
  )
}

/** "Nutrition and diet": the four lavender cards and the actions under them. */
function NutritionPanel({
  status,
  children,
}: {
  /** The first card: "No approved plan" or the approved plan. */
  status: { title: string; text: string }
  /** The actions. */
  children: React.ReactNode
}) {
  return (
    <Panel>
      <PanelTitle title="Nutrition and diet" lead="Rohan K." />
      <WordsCard title={status.title}>{status.text}</WordsCard>
      <WordsCard title="Protein">52 of 110 g after lunch: dal, rice, curd</WordsCard>
      <WordsCard title="Diet">Vegetarian</WordsCard>
      <WordsCard title="Plan">Build muscle, day 4</WordsCard>
      {children}
    </Panel>
  )
}

/** A row of 28px choice pills where more than one can be picked ("Days"). */
function MultiChoices({
  label,
  options,
  value,
  hideLabel = false,
  compact = false,
  single = false,
}: {
  label: string
  options: string[]
  value: string[]
  /** Keep the label for screen readers only ("Diet type", whose title says it). */
  hideLabel?: boolean
  compact?: boolean
  /** One choice only. */
  single?: boolean
}) {
  return (
    <ChoiceGroup
      label={label}
      multiple={!single}
      defaultValue={value}
      className={cn("[&>p]:text-[13px]", hideLabel && "[&>p]:sr-only")}
    >
      {options.map((option) => (
        <ChoiceChip
          key={option}
          value={option}
          className={cn("h-7 py-0 leading-[1.25] dark:bg-transparent", compact ? "px-[11px]" : "px-3.5")}
        >
          {option}
        </ChoiceChip>
      ))}
    </ChoiceGroup>
  )
}

export { DraftPanel, ExerciseProgrammePanel, MultiChoices, NutritionPanel, VitaminB12DraftRow }
