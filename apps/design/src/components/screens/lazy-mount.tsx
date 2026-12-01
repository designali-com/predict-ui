"use client"

import * as React from "react"

/**
 * Mounts its children once the placeholder comes within `rootMargin` of the viewport,
 * so a gallery of a thousand screens only renders the ones being looked at.
 * Once mounted, it stays mounted.
 */
export function LazyMount({
  children,
  rootMargin = "800px",
  className,
  style,
}: {
  children: React.ReactNode
  rootMargin?: string
  className?: string
  style?: React.CSSProperties
}) {
  const ref = React.useRef<HTMLDivElement>(null)
  const [visible, setVisible] = React.useState(false)

  React.useEffect(() => {
    const node = ref.current
    if (!node || visible) return
    if (typeof IntersectionObserver === "undefined") {
      setVisible(true)
      return
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setVisible(true)
          observer.disconnect()
        }
      },
      { rootMargin }
    )
    observer.observe(node)
    return () => observer.disconnect()
  }, [rootMargin, visible])

  return (
    <div ref={ref} className={className} style={style}>
      {visible ? children : null}
    </div>
  )
}
