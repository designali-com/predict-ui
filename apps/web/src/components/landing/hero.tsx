import Image from "next/image"
import Link from "next/link"

import { buttonVariants } from "@workspace/ui/components/button"
import { cn } from "@workspace/ui/lib/utils"

export function Hero() {
  return (
    <section aria-labelledby="hero-heading" className="px-3">
      <div className="relative isolate flex min-h-[560px] flex-col justify-end overflow-hidden rounded-xl bg-black sm:min-h-[640px] lg:h-[791px] lg:min-h-0 lg:block">
        <Image
          src="/landing/hero-runner.jpg"
          alt="Close-up of a runner's legs mid-stride on a track, blurred with motion"
          fill
          sizes="100vw"
          loading="eager"
          fetchPriority="high"
          className="-z-10 object-cover object-[60%_center] lg:object-[center_60%]"
        />
        <div aria-hidden className="absolute inset-0 -z-10 bg-linear-to-b from-transparent via-black/20 via-40% to-black/80 lg:via-transparent lg:via-50% lg:to-black/60" />

        <h1
          id="hero-heading"
          className="px-4 text-[clamp(52px,9.4vw,160px)] leading-[0.8] font-medium tracking-[-0.04em] text-[#f2f2f2] uppercase lg:absolute lg:bottom-0 lg:left-0 lg:px-0"
        >
          Muscle
          <br />
          is the next
          <br />
          <span className="lg:ml-[11px]">vital sign</span>
        </h1>

        <div className="flex flex-col gap-6 px-4 pt-8 pb-6 sm:max-w-[420px] lg:absolute lg:right-[60px] lg:bottom-[45px] lg:w-[358px] lg:gap-[57px] lg:p-0">
          <p className="max-w-[332px] text-[14.2px] leading-[19.9px] tracking-[-0.01em] text-[#bbb]">
            Measure muscle endurance with the Predict+ assessment, then track it every day with Predict X and the
            Predict app.
          </p>
          <div className="flex flex-wrap items-center gap-1">
            <Link
              href="#muscle-age-test"
              className={cn(buttonVariants({ variant: "secondary", size: "lg" }), "px-6 text-sm text-[#030303]")}
            >
              Know your muscle Age
            </Link>
            <Link
              href="#waitlist"
              className={cn(buttonVariants({ size: "lg" }), "bg-brand text-sm text-white hover:bg-brand/90")}
            >
              Get start for free
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
