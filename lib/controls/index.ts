import type { ControlCategory, ControlPage } from "./types";

export type { ControlCategory, ControlPage } from "./types";
export { controlCategories, controlCategoryIntro } from "./types";

import { inputControls } from "./input-controls";
import { displayLayoutControls } from "./display-layout-controls";
import { mediaChartControls } from "./media-chart-controls";
import { mapModernControls } from "./map-modern-controls";
import { modernControlsTwo } from "./modern-controls-2";

export const controlPages: ControlPage[] = [...inputControls, ...displayLayoutControls, ...mediaChartControls, ...mapModernControls, ...modernControlsTwo];

export const controlPath = (page: Pick<ControlPage, "slug">) => `/controls/${page.slug}`;

export function getControlBySlug(slug: string) {
  return controlPages.find((page) => page.slug === slug);
}

export function getControlsByCategory(category: ControlCategory) {
  return controlPages.filter((page) => page.category === category);
}
