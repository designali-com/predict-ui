import type { Registry } from "shadcn/schema"

import { predict } from "./registry-predict"
import { ui } from "./registry-ui"
import { items as items_app_a } from "./items/app-a"
import { items as items_app_b } from "./items/app-b"
import { items as items_app_c } from "./items/app-c"
import { items as items_components_a } from "./items/components-a"
import { items as items_components_b } from "./items/components-b"
import { items as items_glass_a } from "./items/glass-a"
import { items as items_glass_b } from "./items/glass-b"
import { items as items_health_card_shells } from "./items/health-card-shells"
import { items as items_health_charts_bars } from "./items/health-charts-bars"
import { items as items_health_charts_lines } from "./items/health-charts-lines"
import { items as items_health_charts_nights } from "./items/health-charts-nights"
import { items as items_health_elements } from "./items/health-elements"
import { items as items_health_metric_cards_a } from "./items/health-metric-cards-a"
import { items as items_health_metric_cards_b } from "./items/health-metric-cards-b"
import { items as items_health_score } from "./items/health-score"
import { items as items_health_today } from "./items/health-today"
import { items as items_health_twin } from "./items/health-twin"

export const registry = {
  homepage: "https://predict.fit",
  items: [
    ...ui,
    ...predict,
    ...items_app_a,
    ...items_app_b,
    ...items_app_c,
    ...items_components_a,
    ...items_components_b,
    ...items_glass_a,
    ...items_glass_b,
    ...items_health_card_shells,
    ...items_health_charts_bars,
    ...items_health_charts_lines,
    ...items_health_charts_nights,
    ...items_health_elements,
    ...items_health_metric_cards_a,
    ...items_health_metric_cards_b,
    ...items_health_score,
    ...items_health_today,
    ...items_health_twin,
  ],
  name: "predict design",
} satisfies Registry
