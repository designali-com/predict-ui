import Image from "next/image"

import { BracketHeading, LandingContainer } from "./parts"

const dashedLine = "pointer-events-none absolute w-screen border-t border-dashed border-border"

function PlayIcon(props: React.ComponentProps<"svg">) {
  return (
    <svg viewBox="0 0 100 100" fill="none" aria-hidden {...props}>
      <circle cx="50" cy="50" r="41.67" fill="#D9D9D9" fillOpacity="0.2" />
      <path
        d="M37.5 37.51a4.17 4.17 0 0 1 6.32-3.58l20.82 12.49a4.17 4.17 0 0 1 0 7.16L43.82 66.07a4.17 4.17 0 0 1-6.32-3.59V37.51Z"
        fill="white"
      />
    </svg>
  )
}

export function VideoSection() {
  return (
    <section aria-labelledby="video-section-heading" className="relative overflow-x-clip border-b border-dashed border-border">
      <LandingContainer className="flex flex-col items-center border-dashed border-border pb-16 md:pb-24 xl:border-x xl:pb-[127px]">
        <div className="relative w-full max-w-[720px]">
          {/* Dashed guides running from the heading frame to the page edges. */}
          <span aria-hidden className={`${dashedLine} top-0 right-full`} />
          <span aria-hidden className={`${dashedLine} top-0 left-full`} />
          <span aria-hidden className={`${dashedLine} bottom-0 right-full`} />
          <span aria-hidden className={`${dashedLine} bottom-0 left-full`} />
          <BracketHeading
            id="video-section-heading"
            className="text-balance md:py-1.5 md:text-[36px] md:leading-[39.6px] md:tracking-[-0.02em]"
          >
            Predict. Decode biology.
            <br />
            Advance discovery.
          </BracketHeading>
        </div>

        <p className="mt-8 max-w-[720px] text-center text-base text-pretty text-subtle md:text-lg md:leading-[27px]">
          Connect biological data, explore patterns, and guide your next experiment with Predict - a unified workspace
          for bioscience research.
        </p>

        <div className="relative mt-10 aspect-[4/3] w-full max-w-[1176px] overflow-hidden rounded-2xl bg-muted sm:aspect-[1176/583] md:mt-14 md:rounded-[24px]">
          <Image
            src="/landing/video-poster.png"
            alt="Motion-blurred sprinter's feet on a red running track"
            fill
            sizes="(min-width: 1440px) 1176px, 100vw"
            className="object-cover"
          />
          <button
            type="button"
            aria-label="Play video"
            className="absolute top-1/2 left-1/2 size-16 -translate-x-1/2 -translate-y-1/2 rounded-full outline-none focus-visible:ring-2 focus-visible:ring-white/70 md:size-[100px]"
          >
            <PlayIcon className="size-full transition-transform hover:scale-105" />
          </button>
        </div>
      </LandingContainer>
    </section>
  )
}
