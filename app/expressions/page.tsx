import Link from "next/link";
import { ExpressionCard } from "@/components/expressions/expression-card";
import { GuideCard } from "@/components/guides/guide-card";
import { expressionCategories, expressionCategoryIntro, expressionPages, getExpressionsByCategory } from "@/lib/expressions";
import { getGuideBySlug, type Guide } from "@/lib/guides";

export const metadata = {
  title: "Power Automate Expression Reference: Functions, Syntax and Examples",
  description: "Every Power Automate expression function you need, explained with syntax, worked examples and the mistakes people make: concat, split, formatDateTime, addDays, convertTimeZone, coalesce, if, empty, length, first, triggerBody, outputs, items, variables and more.",
  alternates: { canonical: "/expressions" }
};

const guideSlugs = ["power-automate-expressions-explained", "power-automate-time-zones-convert-format-dates", "power-automate-parse-json-guide"];

export default function ExpressionsPage() {
  const guides = guideSlugs.map((slug) => getGuideBySlug(slug)).filter((guide): guide is Guide => Boolean(guide));

  return (
    <section style={{ padding: "54px 0" }}>
      <div className="container" style={{ display: "grid", gap: 34 }}>
        <nav aria-label="Breadcrumb" className="badge-row">
          <Link href="/resources" style={{ color: "var(--accent-strong)", fontWeight: 800 }}>Resources</Link>
        </nav>
        <div style={{ maxWidth: 940 }}>
          <div className="eyebrow">Power Automate expression reference</div>
          <h1 className="page-title">Power Automate expressions, with examples you can copy.</h1>
          <p className="lead">
            {expressionPages.length} pages on the functions you type into the expression box in a cloud flow: the syntax, what each one returns, worked examples and the mistakes people make. Build an expression step by step in the <Link href="/tools/power-automate-expression-builder" style={{ color: "var(--accent-strong)", fontWeight: 700 }}>expression builder</Link>, and see the <Link href="/guides" style={{ color: "var(--accent-strong)", fontWeight: 700 }}>how-to guides</Link> for whole flows.
          </p>
        </div>

        {expressionCategories.map((category) => {
          const pages = getExpressionsByCategory(category);
          if (pages.length === 0) return null;
          return (
            <section key={category} style={{ display: "grid", gap: 18 }}>
              <div>
                <h2 className="section-title">{category}</h2>
                <p style={{ color: "#415049", lineHeight: 1.7, margin: "8px 0 0" }}>{expressionCategoryIntro[category]}</p>
              </div>
              <div className="grid" style={{ gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))" }}>
                {pages.map((page) => <ExpressionCard key={page.slug} page={page} />)}
              </div>
            </section>
          );
        })}

        <section style={{ display: "grid", gap: 18 }}>
          <div>
            <div className="eyebrow">Start here</div>
            <h2 className="section-title">New to expressions?</h2>
          </div>
          <div className="grid" style={{ gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))" }}>
            {guides.map((guide) => <GuideCard guide={guide} key={guide.slug} />)}
          </div>
        </section>
      </div>
    </section>
  );
}
