import Link from "next/link";
import { notFound } from "next/navigation";
import { RichText } from "@/components/guides/guide-blocks";
import { getGlossaryTerm, glossaryPath, glossaryTermPath, glossaryTerms, glossaryTermsWithPages } from "@/lib/glossary/terms";
import { absoluteUrl } from "@/lib/site";

export const dynamicParams = false;

export function generateStaticParams() {
  return glossaryTermsWithPages.map((term) => ({ slug: term.slug }));
}

function pageTitle(term: { term: string; product: string }) {
  return `What is ${term.term}? ${term.product} glossary`;
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const term = getGlossaryTerm(slug);

  if (!term || !term.detail) {
    return { title: "Term not found" };
  }

  const title = pageTitle(term);
  return {
    title,
    description: term.definition,
    keywords: [term.term, `what is ${term.term}`, `${term.term} ${term.product}`, ...(term.aka ?? [])],
    alternates: { canonical: glossaryTermPath(term) },
    openGraph: { title, description: term.definition, type: "article", url: glossaryTermPath(term) }
  };
}

const bodyStyle = { color: "#415049", lineHeight: 1.75, margin: 0 } as const;
const linkStyle = { color: "var(--accent-strong)", fontWeight: 700 } as const;

export default async function GlossaryTermPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const term = getGlossaryTerm(slug);

  if (!term || !term.detail) {
    notFound();
  }

  const links = [...(term.link ? [term.link] : []), ...(term.related ?? [])];
  const siblings = glossaryTerms.filter((other) => other.product === term.product && other.slug !== term.slug).slice(0, 12);
  const termData = {
    "@context": "https://schema.org",
    "@type": "DefinedTerm",
    name: term.term,
    alternateName: term.aka,
    description: term.definition,
    url: absoluteUrl(glossaryTermPath(term)),
    inDefinedTermSet: { "@type": "DefinedTermSet", name: "Power Platform glossary", url: absoluteUrl(glossaryPath) }
  };

  return (
    <section style={{ padding: "54px 0" }}>
      <script dangerouslySetInnerHTML={{ __html: JSON.stringify(termData) }} type="application/ld+json" />
      <div className="container" style={{ display: "grid", gap: 28, maxWidth: 860 }}>
        <nav aria-label="Breadcrumb" className="badge-row">
          <Link href={glossaryPath} style={{ color: "var(--accent-strong)", fontWeight: 800 }}>Glossary</Link>
        </nav>
        <div>
          <div className="eyebrow">{term.product} glossary</div>
          <h1 className="page-title">{term.term}</h1>
          <p className="lead">{term.definition}</p>
          {term.aka?.length ? <p style={{ color: "#5b6b63", margin: "8px 0 0" }}>Also called: {term.aka.join(", ")}</p> : null}
        </div>
        <article className="card" style={{ display: "grid", gap: 16, padding: 24 }}>
          <h2 className="section-title" style={{ fontSize: "1.3rem" }}>In more detail</h2>
          {term.detail.map((paragraph, index) => (
            <p key={index} style={bodyStyle}><RichText text={paragraph} /></p>
          ))}
        </article>
        {links.length ? (
          <section style={{ display: "grid", gap: 10 }}>
            <h2 className="section-title" style={{ fontSize: "1.3rem" }}>Learn more on BuilderVault</h2>
            <ul style={{ display: "grid", gap: 8, margin: 0, paddingLeft: 20 }}>
              {links.map((link) => (
                <li key={link.href}><Link href={link.href} style={linkStyle}>{link.label}</Link></li>
              ))}
            </ul>
          </section>
        ) : null}
        <section style={{ display: "grid", gap: 10 }}>
          <h2 className="section-title" style={{ fontSize: "1.3rem" }}>More {term.product} terms</h2>
          <p style={{ ...bodyStyle, display: "flex", flexWrap: "wrap", gap: "6px 14px" }}>
            {siblings.map((other) => (
              <Link href={other.detail ? glossaryTermPath(other) : `${glossaryPath}#${other.slug}`} key={other.slug} style={linkStyle}>{other.term}</Link>
            ))}
            <Link href={glossaryPath} style={linkStyle}>All terms</Link>
          </p>
        </section>
      </div>
    </section>
  );
}
