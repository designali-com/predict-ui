import type { CSSProperties } from "react"
import Image from "next/image"

import { LandingContainer } from "./parts"

/** Logos at their design size (px); they scale down by ~30% on small screens. */
const logos = [
  { src: "/landing/logos-aging.png", alt: "Aging", width: 114, height: 57 },
  { src: "/landing/logos-sage-journals.png", alt: "Sage Journals", width: 186, height: 43 },
  { src: "/landing/logos-apollo.png", alt: "Apollo Hospitals", width: 90, height: 79 },
  { src: "/landing/logos-nlm.png", alt: "National Library of Medicine", width: 272, height: 48 },
  { src: "/landing/logos-nature.png", alt: "Nature", width: 164, height: 92 },
]

export function Logos() {
  return (
    <section aria-label="Featured in and trusted by" className="py-14 md:py-[88px]">
      <LandingContainer>
        <ul className="flex flex-wrap items-center justify-center gap-x-10 gap-y-8 md:gap-x-[60px]">
          {logos.map((logo) => (
            <li key={logo.src} className="shrink-0">
              <Image
                src={logo.src}
                alt={logo.alt}
                width={logo.width}
                height={logo.height}
                sizes={`${logo.width}px`}
                className="h-auto w-[calc(var(--w)*0.7px)] object-cover md:w-[calc(var(--w)*1px)]"
                style={{ "--w": logo.width, aspectRatio: `${logo.width} / ${logo.height}` } as CSSProperties}
              />
            </li>
          ))}
        </ul>
      </LandingContainer>
    </section>
  )
}
