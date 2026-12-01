import type { Registry } from "shadcn/schema"

export const items: Registry["items"] = [
  {
    name: "glass-layer-demo",
    description: "Glass layer on a link",
    type: "registry:block",
    files: [{ path: "glass/glass-layer/glass-layer-demo.tsx", type: "registry:block" }],
  },
  {
    name: "glass-layer-tinted",
    description: "Tinted glass layer on buttons",
    type: "registry:block",
    files: [{ path: "glass/glass-layer/glass-layer-tinted.tsx", type: "registry:block" }],
  },
  {
    name: "glass-layer-optics",
    description: "Glass layer refraction and blur",
    type: "registry:block",
    files: [{ path: "glass/glass-layer/glass-layer-optics.tsx", type: "registry:block" }],
  },
  {
    name: "glass-lens-demo",
    description: "Glass lens on tabs",
    type: "registry:block",
    files: [{ path: "glass/glass-lens/glass-lens-demo.tsx", type: "registry:block" }],
  },
  {
    name: "glass-lens-radio",
    description: "Glass lens on a radio group",
    type: "registry:block",
    files: [{ path: "glass/glass-lens/glass-lens-radio.tsx", type: "registry:block" }],
  },
  {
    name: "glass-popup-demo",
    description: "Glass popover",
    type: "registry:block",
    files: [{ path: "glass/glass-popup/glass-popup-demo.tsx", type: "registry:block" }],
  },
  {
    name: "glass-popup-match-width",
    description: "Glass popover as wide as its trigger",
    type: "registry:block",
    files: [{ path: "glass/glass-popup/glass-popup-match-width.tsx", type: "registry:block" }],
  },
  {
    name: "glass-popup-filled",
    description: "Glass popover from a filled trigger",
    type: "registry:block",
    files: [{ path: "glass/glass-popup/glass-popup-filled.tsx", type: "registry:block" }],
  },
  {
    name: "glass-select-demo",
    description: "Glass select for a test panel",
    type: "registry:block",
    files: [{ path: "glass/glass-select/glass-select-demo.tsx", type: "registry:block" }],
  },
  {
    name: "glass-select-controlled",
    description: "Controlled glass select",
    type: "registry:block",
    files: [{ path: "glass/glass-select/glass-select-controlled.tsx", type: "registry:block" }],
  },
  {
    name: "glass-select-disabled",
    description: "Disabled glass select",
    type: "registry:block",
    files: [{ path: "glass/glass-select/glass-select-disabled.tsx", type: "registry:block" }],
  },
  {
    name: "glass-slide-to-confirm-demo",
    description: "Slide to book a test",
    type: "registry:block",
    files: [{ path: "glass/glass-slide-to-confirm/glass-slide-to-confirm-demo.tsx", type: "registry:block" }],
  },
  {
    name: "glass-slide-to-confirm-sizes",
    description: "Slide to confirm sizes",
    type: "registry:block",
    files: [{ path: "glass/glass-slide-to-confirm/glass-slide-to-confirm-sizes.tsx", type: "registry:block" }],
  },
  {
    name: "glass-slide-to-confirm-error",
    description: "Slide to confirm with a failing action",
    type: "registry:block",
    files: [{ path: "glass/glass-slide-to-confirm/glass-slide-to-confirm-error.tsx", type: "registry:block" }],
  },
  {
    name: "glass-slide-to-confirm-bare",
    description: "Slide to confirm on a bare track",
    type: "registry:block",
    files: [{ path: "glass/glass-slide-to-confirm/glass-slide-to-confirm-bare.tsx", type: "registry:block" }],
  },
  {
    name: "glass-tabs-demo",
    description: "Glass tabs for a date range",
    type: "registry:block",
    files: [{ path: "glass/glass-tabs/glass-tabs-demo.tsx", type: "registry:block" }],
  },
  {
    name: "glass-tabs-icons",
    description: "Glass tabs with icons",
    type: "registry:block",
    files: [{ path: "glass/glass-tabs/glass-tabs-icons.tsx", type: "registry:block" }],
  },
  {
    name: "glass-tabs-sizes",
    description: "Glass tabs sizes",
    type: "registry:block",
    files: [{ path: "glass/glass-tabs/glass-tabs-sizes.tsx", type: "registry:block" }],
  },
  {
    name: "glass-tabs-color",
    description: "Glass tabs with a coloured lens",
    type: "registry:block",
    files: [{ path: "glass/glass-tabs/glass-tabs-color.tsx", type: "registry:block" }],
  },
]
