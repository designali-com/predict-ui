import Link from "next/link"

import { Button } from "@workspace/ui/components/button"

import { Showcase } from "@/src/components/home/showcase"
import { screenGroups } from "@/src/components/screens/registry"
import { source } from "@/src/lib/source"

const sections = [
  {
    title: "Brand ",
    description: "Logo, colours and type.",
    href: "/docs/design/logos",
  },
  {
    title: "Biomarkers",
    description: "Every marker PREDICT reads, with its reference range.",
    href: "/biomarkers",
  },
]

/** Docs pages per top-level section folder, e.g. { health: 63, glass: 12 }. */
function docsCounts() {
  const counts: Record<string, number> = {}
  for (const page of source.getPages()) {
    const section = page.slugs[0]
    if (page.slugs.length > 1 && section) counts[section] = (counts[section] ?? 0) + 1
  }
  return counts
}

export default function Page() {
  return (
    <div className="mx-auto w-full max-w-7xl border-x">
      <section className="flex flex-col gap-4 border-b px-4 py-16 md:px-8 md:py-24">
        <h1 className="max-w-2xl font-display text-heading-40 md:text-heading-56">
          The PREDICT design system.
        </h1>
        <p className="max-w-xl text-base text-muted-foreground">
          Liquid glass, health components and the app kit behind PREDICT, and every screen of the
          app built with them.
        </p>
        <div className="flex gap-2 pt-2">
          <Button nativeButton={false} render={<Link href="/screens">See the screens</Link>} />
          <Button variant="outline" nativeButton={false} render={<Link href="/docs">Read the docs</Link>} />
        </div>
      </section>

      <Showcase
        stats={{
          docs: docsCounts(),
          flows: screenGroups.map((group) => ({
            slug: group.slug,
            title: group.title,
            description: group.description,
            count: group.screens.length,
          })),
        }}
      />

      <section className="grid md:grid-cols-2">
        {sections.map((section) => (
          <Link
            key={section.href}
            href={section.href}
            className="flex flex-col gap-1 border-b p-6 transition-colors hover:bg-muted/40 md:p-8 md:odd:border-r"
          >
            <h2 className="text-heading-20 font-medium">{section.title}</h2>
            <p className="text-sm text-muted-foreground">{section.description}</p>
          </Link>
        ))}
      </section>
    </div>
  )
}
