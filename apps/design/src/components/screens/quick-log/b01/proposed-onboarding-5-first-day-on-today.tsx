import { ChevronRight, Shield, Users } from "lucide-react"

import { VioletBackdrop } from "@workspace/ui/predict/app/app-page"
import { BodyHero, Greeting } from "@workspace/ui/predict/app/body-hero"
import { StatusChip } from "@workspace/ui/predict/app/clinician"
import { IconTile, PersonAvatar } from "@workspace/ui/predict/app/person-avatar"
import { GlassSurfaceCard } from "@workspace/ui/predict/app/surface-card"

import { APP_ASSETS } from "../../assets"
import { Screen } from "../../screen"
import { QuickLogDock, WeekDial } from "./parts"

export const title = "Proposed onboarding / 5 First day on Today"

const PATIENTS = [
  { name: "Usha Sethi", meta: "39 · F · 2L · 42 days", tag: "active", src: APP_ASSETS.avatarRohan },
  { name: "Suresh Sharma", meta: "52 · M · 4L · 21 days", tag: "active", src: "/app/quick-log/b01/patient-suresh.png" },
  { name: "Anjali Bansal", meta: "48 · F · 2L · 42 days", tag: "Medicine", src: "/app/quick-log/b01/patient-anjali.png" },
  { name: "Vivaan Mehta", meta: "35 · M · 4L · 21 days", tag: "completed", src: "/app/quick-log/b01/patient-vivaan.png" },
  { name: "Rakesh Kumar", meta: "61 · M · 2L · 30 days", tag: "active", initials: "RK" },
] as const

// Figma 1270:8268: the clinician's first Today: urgent tasks, new patients and appointments, and the patient list on the ring.
export default function ProposedOnboarding5FirstDayOnToday() {
  return (
    <Screen>
      <div className="absolute inset-0 overflow-y-auto pb-[120px] [scrollbar-width:none]">
        <BodyHero dial={<WeekDial />} notch={false} className="h-[874px]" />
        <Greeting name="Dr. Manoj" avatarSrc={APP_ASSETS.avatarRohan} />

        <div className="relative z-10 mx-auto mt-[160px] flex w-[346px] flex-col">
          <GlassSurfaceCard className="rounded-[32px] p-6">
            <div className="flex items-center gap-3 px-2 py-3">
              <IconTile>
                <Shield aria-hidden="true" strokeWidth={1.75} />
              </IconTile>
              <div className="min-w-0 flex-1">
                <p className="text-base font-medium text-foreground">Urgent tasks</p>
                <p className="text-sm text-subtle">None in your inbox</p>
              </div>
            </div>
          </GlassSurfaceCard>

          <div className="mt-2.5 flex gap-2.5">
            {[
              { label: "New patients", value: "56" },
              { label: "Appointments", value: "23" },
            ].map((stat) => (
              <GlassSurfaceCard key={stat.label} className="flex-1 gap-5 rounded-[32px] p-6">
                <p className="text-base leading-6 text-foreground">{stat.label}</p>
                <p className="text-[32px] leading-6 text-foreground tabular-nums">{stat.value}</p>
              </GlassSurfaceCard>
            ))}
          </div>

          <GlassSurfaceCard className="mt-1.5 gap-3 rounded-[32px] p-6">
            <header className="flex items-center justify-between">
              <h2 className="text-base leading-5 text-foreground">My patients</h2>
              <p className="text-xs leading-4 text-subtle">Active 38</p>
            </header>
            <ul className="flex flex-col gap-3">
              {PATIENTS.map((patient) => (
                <li key={patient.name}>
                  <button
                    type="button"
                    className="flex h-14 w-full items-center justify-between rounded-[24px] text-start outline-none focus-visible:ring-2 focus-visible:ring-brand/40"
                  >
                    <span className="flex items-center gap-3">
                      {"initials" in patient ? (
                        <span className="flex size-12 items-center justify-center rounded-full border border-black/8 bg-lavender text-[17px] leading-6 text-foreground">
                          {patient.initials}
                        </span>
                      ) : (
                        <PersonAvatar name={patient.name} src={patient.src} className="size-12" />
                      )}
                      <span className="flex flex-col whitespace-nowrap">
                        <span className="text-[19px] leading-[22px] text-foreground">{patient.name}</span>
                        <span className="text-[11px] leading-4 text-subtle">{patient.meta}</span>
                      </span>
                    </span>
                    <span className="flex items-center gap-1.5">
                      <StatusChip className="h-6 shadow-none">{patient.tag}</StatusChip>
                      <ChevronRight aria-hidden="true" className="size-[18px] text-foreground" />
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          </GlassSurfaceCard>
        </div>
      </div>

      <VioletBackdrop variant="fade" fadeHeight={100} className="z-30" />
      <QuickLogDock today="brand" ask="rest" secondLabel="Patients" secondIcon={<Users aria-hidden="true" strokeWidth={1.5} />} />
    </Screen>
  )
}
