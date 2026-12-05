import Link from "next/link";
import { ErrorCard } from "@/components/errors/error-card";
import { GuideCard } from "@/components/guides/guide-card";
import { errorPages, errorProducts, getErrorsByProduct } from "@/lib/errors";
import { getGuideBySlug, type Guide } from "@/lib/guides";
import { errorProductAnchor } from "@/lib/navigation";

export const metadata = {
  title: "Power Automate, Power Apps, Power Pages and Solution Error Messages and Fixes",
  description: "Look up a Power Automate or Power Apps error message and get its meaning, causes and fix. Covers InvalidTemplate, null values, Parse JSON, Filter Query, throttling, approvals, Dataverse plug-ins and limits, flows called from Power Apps, broken connections and sign-in, Patch errors, solution imports, desktop flows, model-driven app forms, the Power Pages Web API, AI Builder and Copilot Studio agent error codes.",
  alternates: { canonical: "/errors" }
};

const productIntro: Record<string, string> = {
  "Power Automate": "Errors from a failed flow run, the expression editor or a trigger, including approvals and Dataverse actions.",
  "Connections and sign-in": "Errors from broken connections, expired sign-ins, security policies, licences and permissions, with what you can fix yourself and what to ask an administrator.",
  "Power Apps": "Errors that appear when a canvas app saves or loads data or runs a flow, notices from Power Apps Studio, and model-driven form, script and command bar errors.",
  Dataverse: "Errors from plug-ins and custom code on Dataverse tables, database timeouts, and the service protection limits that throttle busy flows and integrations.",
  "Solution import": "Errors from importing, upgrading and uninstalling solutions, and from flows after a deployment.",
  "Desktop flows": "Errors from Power Automate for desktop: browser and UI automation, machine sign-in, unattended sessions and desktop flow connections.",
  "Power Pages": "Errors from Power Pages sites, the Web API and site security: sites that won't load, exposed columns, table permissions, request tokens and table names.",
  "Copilot Studio": "Error codes from Copilot Studio agents: agent flows that time out or return nothing, topic loops and redirects, usage limits, content filtering, sign-in and data policies.",
  "AI Builder": "Errors from AI Builder models and actions: document processing timeouts, training failures, model publishing and environment setup."
};

const guideSlugs = ["troubleshoot-failed-flow-run", "fix-common-power-fx-formula-errors"];

export default function ErrorsPage() {
  const guides = guideSlugs.map((slug) => getGuideBySlug(slug)).filter((guide): guide is Guide => Boolean(guide));

  return (
    <section style={{ padding: "54px 0" }}>
      <div className="container" style={{ display: "grid", gap: 34 }}>
        <nav aria-label="Breadcrumb" className="badge-row">
          <Link href="/resources" style={{ color: "var(--accent-strong)", fontWeight: 800 }}>Resources</Link>
        </nav>
        <div style={{ maxWidth: 940 }}>
          <div className="eyebrow">Error library</div>
          <h1 className="page-title">Power Platform errors, explained and fixed.</h1>
          <p className="lead">
            {errorPages.length} error messages, each on its own page: what the message means, the causes in order of likelihood, the fix for each one, and how to stop it coming back. Match your error on its first few words, because the wording changes a little between releases.
          </p>
          <p style={{ margin: "14px 0 0" }}>
            <Link className="button secondary" href="/tools/error-message-finder">Paste your error into the error message finder</Link>
          </p>
        </div>

        {errorProducts.map((product) => (
          <section id={errorProductAnchor(product)} key={product} style={{ display: "grid", gap: 18 }}>
            <div>
              <div className="eyebrow">{product}</div>
              <h2 className="section-title">{product} errors</h2>
              <p style={{ color: "#415049", lineHeight: 1.7, margin: "8px 0 0" }}>{productIntro[product]}</p>
            </div>
            <div className="grid" style={{ gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))" }}>
              {getErrorsByProduct(product).map((page) => <ErrorCard key={page.slug} page={page} />)}
            </div>
          </section>
        ))}

        <section style={{ display: "grid", gap: 18 }}>
          <div>
            <div className="eyebrow">Start here</div>
            <h2 className="section-title">Not sure which error you have?</h2>
          </div>
          <div className="grid" style={{ gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))" }}>
            {guides.map((guide) => <GuideCard guide={guide} key={guide.slug} />)}
          </div>
        </section>
      </div>
    </section>
  );
}
