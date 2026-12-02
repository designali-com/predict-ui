import Image from "next/image"

import { BracketHeading, LandingContainer } from "./parts"

const ARTICLES = [
  {
    title: "Metabolism",
    text: "Muscle is your body's largest consumer of glucose. Healthy muscle improves insulin sensitivity, regulates blood sugar.",
    image: "/landing/journal-metabolism.png",
    alt: "Man stretching after a workout, with an amino acids reading of 8.08 mcmol/L marked in range",
  },
  {
    title: "Inflammation",
    text: "Healthy muscle helps regulate inflammation. Declining muscle quality is often associated with elevated inflammatory markers linked.",
    image: "/landing/journal-inflammation.png",
    alt: "Man checking his blood sugar, with a list of issues and goals including insulin resistance and liver stress",
  },
  {
    title: "Longevity",
    text: "Muscle health is one of the strongest indicators of healthy aging. Preserving muscle may improve resilience,.",
    image: "/landing/journal-longevity.png",
    alt: "Biological age card showing 28.8 years, 6.5 years younger than calendar age",
  },
  {
    title: "Brain Health",
    text: "Physical activity and healthy muscle are associated with better cognitive function through biochemical signaling between muscles.",
    image: "/landing/journal-brain-health.png",
    alt: "Tablet showing the Predict screen for selecting tests",
  },
]

export function Journal() {
  return (
    <section aria-labelledby="journal-heading" className="overflow-hidden border-b border-dashed border-border">
      <div className="border-b border-dashed border-border">
        <LandingContainer>
          <BracketHeading
            id="journal-heading"
            className="tracking-[-0.02em] text-balance text-foreground md:text-[36px] md:leading-[1.1]"
          >
            Predict. Decode biology.
            <br />
            Latest from the journal
          </BracketHeading>
        </LandingContainer>
      </div>

      <LandingContainer>
        <p className="mx-auto max-w-[720px] pt-8 pb-10 text-center text-base leading-[1.5] text-pretty text-subtle md:pb-14 md:text-lg">
          Connect biological data, explore patterns, and guide your next experiment with Predict - a unified workspace
          for bioscience research.
        </p>
      </LandingContainer>

      {/* Scrolls sideways; the first card lines up 122px into the 1440 content width. */}
      <div
        role="region"
        aria-label="Latest journal articles"
        tabIndex={0}
        className="overflow-x-auto overscroll-x-contain pt-2 pb-16 [scrollbar-width:none] focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-brand md:pb-20 [&::-webkit-scrollbar]:hidden"
      >
        <ul className="flex w-max gap-4 px-4 md:gap-[26px] md:px-8 xl:pr-8 xl:pl-[max(2rem,calc((100vw-1440px)/2+122px))]">
          {ARTICLES.map((article) => (
            <li key={article.title} className="w-[280px] shrink-0 md:w-[389px]">
              <article className="flex flex-col">
                <div className="relative aspect-[389/278] overflow-hidden rounded-[22px] border border-white/20 bg-canvas">
                  <Image
                    src={article.image}
                    alt={article.alt}
                    fill
                    sizes="(min-width: 768px) 389px, 280px"
                    className="object-cover"
                  />
                </div>
                <div className="flex flex-col gap-3 px-[25px] pt-7">
                  <h3 className="text-xl leading-none text-foreground md:text-[23.5px]">{article.title}</h3>
                  <p className="max-w-[325px] text-sm leading-[1.67] text-foreground/60">{article.text}</p>
                </div>
              </article>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
