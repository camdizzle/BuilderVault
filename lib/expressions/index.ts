import type { ExpressionCategory, ExpressionPage } from "./types";
import { arrayLogicExpressions } from "./array-logic-expressions";
import { conversionMathExpressions } from "./conversion-math-expressions";
import { dateExpressions } from "./date-expressions";
import { flowDataExpressions } from "./flow-data-expressions";
import { textExpressions } from "./text-expressions";
import { round50Expressions } from "./round50-expressions";

export type { ExpressionCategory, ExpressionPage } from "./types";
export { expressionCategories, expressionCategoryIntro } from "./types";

export const expressionPages: ExpressionPage[] = [
  ...textExpressions,
  ...arrayLogicExpressions,
  ...conversionMathExpressions,
  ...dateExpressions,
  ...flowDataExpressions,
  ...round50Expressions
];

export const expressionPath = (page: Pick<ExpressionPage, "slug">) => `/expressions/${page.slug}`;

export function getExpressionBySlug(slug: string) {
  return expressionPages.find((page) => page.slug === slug);
}

export function getExpressionsByCategory(category: ExpressionCategory) {
  return expressionPages.filter((page) => page.category === category);
}
