import type { GuideLink, GuideSection } from "../guides/types";

export type ExpressionCategory =
  | "Text"
  | "Arrays and collections"
  | "Logic and comparison"
  | "Conversion"
  | "Maths"
  | "Dates and times"
  | "Flow data: triggers, actions and variables"
  | "Objects, URIs and XML";

export type ExpressionPage = {
  /** URL segment under /expressions. */
  slug: string;
  /** The function or functions the page covers, as written in an expression. */
  name: string;
  category: ExpressionCategory;
  /** Page heading. */
  title: string;
  description: string;
  keywords: string[];
  /** ISO dates. */
  published: string;
  updated: string;
  /** The short answer, shown at the top of the page. Plain text. */
  quickAnswer: string;
  /** Syntax lines, shown in a copyable block. */
  syntax: string;
  /** Rows of [parameter, required or optional, what it is]. Supports `code` and **bold**. */
  parameters: string[][];
  /** What the function gives back. Supports `code` and **bold**. */
  returns: string;
  /** One line on the most common trap. Supports `code`, **bold** and links. */
  watchOut: string;
  sections: GuideSection[];
  /** Plain text only: these are also published as FAQ structured data. */
  faqs: Array<{ question: string; answer: string }>;
  /** Slugs of other expression pages. */
  relatedExpressions: string[];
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

export const expressionCategoryIntro: Record<ExpressionCategory, string> = {
  "Text": "Join, cut, search, replace and change the case of strings, and format numbers as text.",
  "Arrays and collections": "Count, test, slice, join and combine arrays, and work with the first, last or a range of items.",
  "Logic and comparison": "Compare values, combine tests with and, or and not, pick a value with if, and fall back when something is null.",
  "Conversion": "Turn values into integers, decimals, strings, booleans, arrays, JSON, XML, base64 and data URIs.",
  "Maths": "Add, subtract, multiply and divide, find remainders, minimums and maximums, and make random numbers.",
  "Dates and times": "Get the current time, add to it, convert time zones, format dates, and find the start of a day or month.",
  "Flow data: triggers, actions and variables": "Read the trigger, earlier actions, loop items, variables and the flow itself.",
  "Objects, URIs and XML": "Add, change and remove JSON properties, read parts of a URL, and query XML."
};

export const expressionCategories = Object.keys(expressionCategoryIntro) as ExpressionCategory[];

/** A function's entry in Microsoft's workflow expression reference, by its anchor (the function name in lower case). */
export const wdlRef = (anchor: string, label: string): GuideLink => ({
  href: `https://learn.microsoft.com/en-us/azure/logic-apps/expression-functions-reference#${anchor}`,
  label
});
