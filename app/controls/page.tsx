import Link from "next/link";
import { ControlCard } from "@/components/controls/control-card";
import { GuideCard } from "@/components/guides/guide-card";
import { controlCategories, controlCategoryIntro, controlPages, getControlsByCategory } from "@/lib/controls";
import { getGuideBySlug, type Guide } from "@/lib/guides";

export const metadata = {
  title: "Power Apps Controls Reference: Canvas App Controls, Properties and Examples",
  description: "The canvas app controls you use most, one page each: gallery, form, combo box, drop-down, text input, button, date picker, toggle, camera, barcode scanner, attachments, containers, timer and more, with key properties, formulas you can copy and the mistakes people make.",
  alternates: { canonical: "/controls" }
};

const guideSlugs = ["power-apps-modern-controls-themes", "power-apps-responsive-layout-containers", "power-apps-accessible-canvas-apps"];

export default function ControlsPage() {
  const guides = guideSlugs.map((slug) => getGuideBySlug(slug)).filter((guide): guide is Guide => Boolean(guide));

  return (
    <section style={{ padding: "54px 0" }}>
      <div className="container" style={{ display: "grid", gap: 34 }}>
        <nav aria-label="Breadcrumb" className="badge-row">
          <Link href="/resources" style={{ color: "var(--accent-strong)", fontWeight: 800 }}>Resources</Link>
        </nav>
        <div style={{ maxWidth: 940 }}>
          <div className="eyebrow">Canvas app control reference</div>
          <h1 className="page-title">Power Apps controls, with formulas you can copy.</h1>
          <p className="lead">
            {controlPages.length} pages on the controls you add to a canvas app: the properties that matter, formulas for the jobs people use them for, how the classic and modern versions differ, and the mistakes people make. For the formulas themselves, see the <Link href="/functions" style={{ color: "var(--accent-strong)", fontWeight: 700 }}>Power Fx function reference</Link>.
          </p>
        </div>

        {controlCategories.map((category) => {
          const pages = getControlsByCategory(category);
          if (pages.length === 0) return null;
          return (
            <section key={category} style={{ display: "grid", gap: 18 }}>
              <div>
                <h2 className="section-title">{category}</h2>
                <p style={{ color: "#415049", lineHeight: 1.7, margin: "8px 0 0" }}>{controlCategoryIntro[category]}</p>
              </div>
              <div className="grid" style={{ gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))" }}>
                {pages.map((page) => <ControlCard key={page.slug} page={page} />)}
              </div>
            </section>
          );
        })}

        <section style={{ display: "grid", gap: 18 }}>
          <div>
            <div className="eyebrow">Start here</div>
            <h2 className="section-title">Building screens?</h2>
          </div>
          <div className="grid" style={{ gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))" }}>
            {guides.map((guide) => <GuideCard guide={guide} key={guide.slug} />)}
          </div>
        </section>
      </div>
    </section>
  );
}
