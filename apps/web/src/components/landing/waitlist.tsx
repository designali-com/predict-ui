import Image from "next/image"
import { Mail, Sparkles } from "lucide-react"

import { LandingContainer } from "./parts"
import { WaitlistForm } from "./waitlist-form"

const points = [
  {
    icon: Mail,
    title: "Questions?",
    body: "support@predict.fit",
    href: "mailto:support@predict.fit",
  },
  {
    icon: Sparkles,
    title: "Access",
    body: "Early invitation to launch features",
  },
] as const

/** "Join the Waitlist": a two-panel card over the particle-sphere background. */
export function Waitlist() {
  return (
    <section
      id="waitlist"
      aria-labelledby="waitlist-heading"
      className="relative isolate overflow-hidden pt-12 pb-32 md:pt-[70px] md:pb-[220px]"
    >
      <Image
        src="/landing/waitlist-sphere.png"
        alt=""
        fill
        sizes="100vw"
        className="-z-10 object-cover object-bottom dark:opacity-70"
      />
      <LandingContainer>
        <div className="mx-auto grid max-w-[896px] overflow-hidden rounded-3xl border-x border-dashed bg-background/70 shadow-[0_40px_60px_rgb(0_0_0/0.1)] backdrop-blur-md md:grid-cols-2">
          <div className="flex flex-col p-6 sm:p-10">
            <p className="pb-4 text-xs leading-4 font-medium tracking-[0.2em] text-brand uppercase">Early Access</p>
            <h2
              id="waitlist-heading"
              className="pb-4 text-[30px] leading-9 font-medium tracking-[0.025em] text-foreground"
            >
              Join the Waitlist
            </h2>
            <p className="max-w-[367px] pb-4 text-base leading-[26px] text-muted-foreground">
              Be among the first to experience our platform before everyone else.
            </p>
            <p className="pb-4 text-sm leading-[22.75px] text-muted-foreground">No spam. Early access only.</p>
            <ul className="grid gap-2 pt-4">
              {points.map(({ icon: Icon, title, body, ...rest }) => (
                <li key={title} className="flex items-center gap-3 py-3">
                  <span className="flex shrink-0 rounded-full border bg-background p-3">
                    <Icon aria-hidden className="size-5 text-foreground" strokeWidth={1.5} />
                  </span>
                  <span className="flex flex-col">
                    <span className="text-sm leading-5 font-medium text-foreground">{title}</span>
                    {"href" in rest ? (
                      <a
                        href={rest.href}
                        className="text-xs leading-4 text-muted-foreground underline-offset-2 hover:text-foreground hover:underline"
                      >
                        {body}
                      </a>
                    ) : (
                      <span className="text-xs leading-4 text-muted-foreground">{body}</span>
                    )}
                  </span>
                </li>
              ))}
            </ul>
          </div>
          <div className="flex items-center border-t border-dashed p-6 sm:p-8 md:border-t-0 md:border-l">
            <WaitlistForm />
          </div>
        </div>
      </LandingContainer>
    </section>
  )
}
