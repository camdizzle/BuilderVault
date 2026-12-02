import Link from "next/link";
import { glossaryLetter, glossaryPath, glossaryTermPath, glossaryTerms } from "@/lib/glossary/terms";
import { absoluteUrl } from "@/lib/site";

const title = "Power Platform glossary: Power Apps, Power Automate, Dataverse and Copilot Studio terms";
const description =
  "Plain-English definitions of the Power Platform terms makers meet: delegation, named formulas, cloud flows, trigger conditions, Dataverse tables and choices, security roles, solutions, web roles, topics, agents and more, with the old names Microsoft used to use.";

export const metadata = {
  title,
  description,
  keywords: ["Power Platform glossary", "Power Apps terms", "Dataverse terminology", "Power Automate glossary", "Copilot Studio terms", "Power Platform definitions"],
  alternates: { canonical: glossaryPath },
  openGraph: { title, description, type: "website", url: glossaryPath }
};

const linkStyle = { color: "var(--accent-strong)", fontWeight: 700 } as const;

export default function GlossaryPage() {
  const letters = Array.from(new Set(glossaryTerms.map(glossaryLetter)));
  const termSetData = {
    "@context": "https://schema.org",
    "@type": "DefinedTermSet",
    name: "Power Platform glossary",
    url: absoluteUrl(glossaryPath),
    hasDefinedTerm: glossaryTerms.map((term) => ({
      "@type": "DefinedTerm",
      name: term.term,
      description: term.definition,
      url: absoluteUrl(term.detail ? glossaryTermPath(term) : `${glossaryPath}#${term.slug}`)
    }))
  };

  return (
    <section style={{ padding: "54px 0" }}>
      <script dangerouslySetInnerHTML={{ __html: JSON.stringify(termSetData) }} type="application/ld+json" />
      <div className="container" style={{ display: "grid", gap: 34 }}>
        <nav aria-label="Breadcrumb" className="badge-row">
          <Link href="/resources" style={{ color: "var(--accent-strong)", fontWeight: 800 }}>Resources</Link>
        </nav>
        <div style={{ maxWidth: 940 }}>
          <div className="eyebrow">Power Platform glossary</div>
          <h1 className="page-title">Power Platform terms, in plain English.</h1>
          <p className="lead">
            {glossaryTerms.length} terms from Power Apps, Power Fx, Power Automate, Dataverse, Copilot Studio, Power Pages and administration, each with a short definition and a link to the page that explains it. Old names, such as entity, option set and Common Data Service, are listed with each term. To learn in order, follow a <Link href="/start" style={linkStyle}>learning path</Link>.
          </p>
        </div>
        <nav aria-label="Letters" style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
          {letters.map((letter) => (
            <a className="badge" href={`#letter-${letter}`} key={letter} style={{ fontWeight: 800, minWidth: 36, textAlign: "center" }}>{letter}</a>
          ))}
        </nav>
        {letters.map((letter) => (
          <section aria-labelledby={`letter-${letter}`} key={letter} style={{ display: "grid", gap: 14 }}>
            <h2 className="section-title" id={`letter-${letter}`}>{letter}</h2>
            <dl style={{ display: "grid", gap: 18, margin: 0 }}>
              {glossaryTerms.filter((term) => glossaryLetter(term) === letter).map((term) => (
                <div id={term.slug} key={term.slug} style={{ borderTop: "1px solid var(--line)", paddingTop: 14, scrollMarginTop: 90 }}>
                  <dt style={{ alignItems: "baseline", display: "flex", flexWrap: "wrap", gap: "6px 12px" }}>
                    {term.detail ? (
                      <Link href={glossaryTermPath(term)} style={{ ...linkStyle, fontSize: "1.08rem" }}>{term.term}</Link>
                    ) : (
                      <strong style={{ fontSize: "1.08rem" }}>{term.term}</strong>
                    )}
                    <span style={{ color: "#5b6b63", fontSize: "0.86rem" }}>{term.product}</span>
                  </dt>
                  <dd style={{ margin: "6px 0 0" }}>
                    <p style={{ color: "#415049", lineHeight: 1.7, margin: 0 }}>{term.definition}</p>
                    {term.aka?.length ? (
                      <p style={{ color: "#5b6b63", fontSize: "0.92rem", margin: "4px 0 0" }}>Also called: {term.aka.join(", ")}</p>
                    ) : null}
                    {term.link ? (
                      <p style={{ margin: "4px 0 0" }}>
                        <Link href={term.link.href} style={linkStyle}>{term.link.label}</Link>
                      </p>
                    ) : null}
                  </dd>
                </div>
              ))}
            </dl>
          </section>
        ))}
      </div>
    </section>
  );
}
