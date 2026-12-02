import Image from "next/image"

import { cn } from "@workspace/ui/lib/utils"

import { LandingContainer } from "./parts"

type Stat = { value: string; label: string; description: string; featured?: boolean }

const STATS: Stat[] = [
  {
    value: "24",
    label: "Novel biomarkers",
    description: "Read from a single blood test with Predict Omni.",
    featured: true,
  },
  { value: "7", label: "Body systems", description: "Biomarkers grouped across seven systems for a body view." },
  { value: "1st", label: "Muscle age clock", description: "The world’s first muscle age clock, built on years of research." },
  { value: "24/7", label: "Muscle monitoring", description: "Predict X and the app track your muscle between tests." },
]

export function Stats() {
  return (
    <section aria-labelledby="stats-heading" className="border-b border-dashed border-border">
      <LandingContainer className="border-dashed border-border pt-14 pb-12 md:pt-[72px] md:pb-[63px] xl:border-x">
        <h2
          id="stats-heading"
          className="mx-auto max-w-[720px] text-center text-[28px] leading-[1.1] font-medium tracking-[-0.02em] text-balance text-foreground md:text-[36px]"
        >
          Trusted by 10,000+ care organisations across World
        </h2>

        <ul className="mx-auto mt-10 grid max-w-[1304px] grid-cols-1 gap-3 sm:grid-cols-2 md:mt-[57px] xl:grid-cols-4">
          {STATS.map((stat) => (
            <li
              key={stat.label}
              className={cn(
                "relative isolate flex min-h-[260px] flex-col justify-between overflow-hidden rounded-3xl px-8 pt-3 pb-8 sm:aspect-square sm:min-h-0 xl:px-11 xl:pb-[42px]",
                stat.featured ? "bg-brand text-white" : "bg-muted/30 text-brand dark:text-foreground"
              )}
            >
              {stat.featured ? (
                <Image
                  src="/landing/stats-biomarkers-wave.png"
                  alt=""
                  aria-hidden
                  width={634}
                  height={550}
                  sizes="(min-width: 1280px) 317px, (min-width: 640px) 50vw, 100vw"
                  className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-[86.75%] w-full object-cover object-left-top opacity-40"
                />
              ) : null}
              <p className="text-[72px] leading-[1.2] tracking-[-0.0075em] whitespace-nowrap sm:text-[96px]">
                {stat.value}
              </p>
              <div className="flex flex-col gap-2">
                <h3 className="text-2xl leading-[1.28] font-normal tracking-[-0.005em]">{stat.label}</h3>
                <p className="max-w-[229px] text-base leading-[1.28] tracking-[-0.005em] opacity-60">{stat.description}</p>
              </div>
            </li>
          ))}
        </ul>
      </LandingContainer>
    </section>
  )
}
