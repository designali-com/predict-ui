import Image from "next/image"

import { FourStepsAccordion } from "./four-steps-accordion"
import { LandingContainer } from "./parts"

/** "Four Steps. One Complete Picture." — intro, photo and the steps accordion. */
export function FourSteps() {
  return (
    <section aria-labelledby="four-steps-heading" className="border-b border-dashed">
      <LandingContainer className="border-dashed xl:border-x">
        <div className="py-16 lg:px-12 lg:py-[72px] xl:pr-[83px] xl:pl-[120px]">
          <h2
            id="four-steps-heading"
            className="max-w-[358px] text-[28px] leading-[1.1] font-medium text-foreground md:text-[32px]"
          >
            Four Steps. One Complete Picture.
          </h2>
          <p className="mt-3 max-w-[481px] text-xs leading-5 text-foreground/60">
            Most people think of muscle as strength or fitness. In reality, it is one of the body&apos;s most
            important organs for maintaining metabolic health, immune function, mobility, and healthy aging.
          </p>

          <div className="mt-10 grid items-start gap-10 lg:grid-cols-[minmax(0,621fr)_minmax(0,566fr)] lg:gap-[50px]">
            <div className="relative aspect-[621/393] overflow-hidden rounded-[20px] border border-dashed border-foreground/50">
              <Image
                src="/landing/steps-basketball.jpg"
                alt="Two basketball players in motion, blurred as they race down the court"
                fill
                sizes="(min-width: 1440px) 621px, (min-width: 1024px) 50vw, 100vw"
                className="object-cover"
              />
            </div>
            <FourStepsAccordion />
          </div>
        </div>
      </LandingContainer>
    </section>
  )
}
