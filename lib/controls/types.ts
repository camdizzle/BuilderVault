import type { GuideLink, GuideSection } from "../guides/types";

export type ControlCategory =
  | "Input"
  | "Choosing from a list"
  | "Display"
  | "Data and layout"
  | "Media and devices"
  | "Charts and reports";

export type ControlPage = {
  /** URL segment under /controls. */
  slug: string;
  /** The control's name as it appears in Power Apps Studio. */
  name: string;
  category: ControlCategory;
  /** Page heading. */
  title: string;
  description: string;
  keywords: string[];
  /** ISO dates. */
  published: string;
  updated: string;
  /** The short answer, shown at the top of the page. Plain text. */
  quickAnswer: string;
  /** Where to find it on the Insert pane. Supports `code` and **bold**. */
  insert: string;
  /** Classic and modern versions. Supports `code`, **bold** and links. */
  versions: string;
  /** One line on the most common trap. Supports `code`, **bold** and links. */
  watchOut: string;
  /** Rows of [property, what it does]. Supports `code`, **bold** and links. */
  properties: string[][];
  sections: GuideSection[];
  /** Plain text only: these are also published as FAQ structured data. */
  faqs: Array<{ question: string; answer: string }>;
  /** Slugs of other control pages. */
  relatedControls: string[];
  /** Power Fx function page slugs. */
  relatedFunctions: string[];
  /** Guide slugs. */
  relatedGuides: string[];
  /** Error page slugs. */
  relatedErrors: string[];
  /** Pattern slugs. */
  relatedPatterns: string[];
  /** Tool slugs. */
  relatedTools: string[];
  /** Microsoft documentation the page was checked against. */
  sources: GuideLink[];
};

export const controlCategoryIntro: Record<ControlCategory, string> = {
  "Input": "Buttons, text boxes, dates, toggles, sliders and the other controls people type, tap or draw in.",
  "Choosing from a list": "Combo boxes, drop-downs, radio buttons and list boxes, for picking one value or several.",
  "Display": "Labels, HTML text, images, icons and the other controls that show information.",
  "Data and layout": "Galleries, forms, cards, tables, screens and containers: the controls that hold data and arrange the app.",
  "Media and devices": "The camera, barcode scanner, microphone, attachments, pictures, video and timers.",
  "Charts and reports": "Built-in column, line and pie charts, and Power BI tiles."
};

export const controlCategories = Object.keys(controlCategoryIntro) as ControlCategory[];

const controlsBase = "https://learn.microsoft.com/en-us/power-apps/maker/canvas-apps/controls";
/** A classic control's reference page, by its file name without .md, such as control-button. */
export const controlDoc = (page: string, label: string): GuideLink => ({ href: `${controlsBase}/${page}`, label });
/** A modern control's reference page, by its file name without .md, such as modern-control-button. */
export const modernDoc = (page: string, label: string): GuideLink => ({ href: `${controlsBase}/modern-controls/${page}`, label });
