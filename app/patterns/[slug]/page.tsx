import Link from "next/link";
import { notFound } from "next/navigation";
import { BulletList } from "@/components/patterns/bullet-list";
import { DetailSection } from "@/components/patterns/detail-section";
import { DownloadPromo } from "@/components/growth/download-promo";
import { NewsletterSignup } from "@/components/growth/newsletter-signup";
import { ServicesCta } from "@/components/growth/services-cta";
import { PatternBadges } from "@/components/patterns/pattern-badges";
import { PatternCard } from "@/components/patterns/pattern-card";
import { CopyCodeBlock } from "@/components/ui/copy-code-block";
import { getCollectionsForPattern } from "@/lib/patterns/collections";
import {
  getAllPatterns,
  getPatternBySlug,
  getRelatedPatterns
} from "@/lib/patterns/patterns";
import { isPatternIndexable } from "@/lib/patterns/indexing";
import { getPagesLinkingToPattern, getSimilarPatterns } from "@/lib/patterns/links";
import { getPatternSeo } from "@/lib/patterns/seo";
import { absoluteUrl, authorStructuredData, formatDisplayDate, publisherOrganization, siteAuthor } from "@/lib/site";

type PatternDetailPageProps = {
  params: Promise<{
    slug: string;
  }>;
};

export function generateStaticParams() {
  return getAllPatterns().map((pattern) => ({
    slug: pattern.slug
  }));
}

export async function generateMetadata({ params }: PatternDetailPageProps) {
  const { slug } = await params;
  const pattern = getPatternBySlug(slug);

  if (!pattern) {
    return {
      title: "Pattern"
    };
  }

  const seo = getPatternSeo(pattern);

  return {
    ...(isPatternIndexable(pattern) ? {} : { robots: { index: false, follow: true } }),
    alternates: {
      canonical: `/patterns/${pattern.slug}`
    },
    title: seo.seoTitle,
    description: seo.seoDescription,
    keywords: [
      seo.primaryKeyword,
      ...seo.secondaryKeywords,
      pattern.category,
      pattern.subCategory,
      pattern.difficulty,
      ...pattern.platform,
      ...pattern.tags
    ],
    openGraph: {
      description: seo.seoDescription,
      title: seo.seoTitle,
      type: "article",
      url: `/patterns/${pattern.slug}`
    }
  };
}

export default async function PatternDetailPage({ params }: PatternDetailPageProps) {
  const { slug } = await params;
  const pattern = getPatternBySlug(slug);

  if (!pattern) {
    notFound();
  }

  const seo = getPatternSeo(pattern);
  const relatedPatterns = getRelatedPatterns(pattern);
  const relatedCollections = getCollectionsForPattern(pattern.slug);
  const explainedIn = getPagesLinkingToPattern(pattern.slug);
  const similarPatterns = getSimilarPatterns(pattern, relatedPatterns.map((related) => related.slug), 3);
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            item: absoluteUrl("/patterns"),
            name: "Patterns",
            position: 1
          },
          {
            "@type": "ListItem",
            item: absoluteUrl(seo.topicPath),
            name: seo.topicLabel,
            position: 2
          },
          {
            "@type": "ListItem",
            item: absoluteUrl(`/patterns/${pattern.slug}`),
            name: pattern.title,
            position: 3
          }
        ]
      },
      {
        "@type": "TechArticle",
        about: seo.secondaryKeywords,
        articleSection: pattern.category,
        dateModified: pattern.updatedAt,
        datePublished: pattern.createdAt,
        description: seo.seoDescription,
        headline: seo.seoTitle,
        isAccessibleForFree: true,
        keywords: seo.secondaryKeywords.join(", "),
        mainEntityOfPage: absoluteUrl(`/patterns/${pattern.slug}`),
        proficiencyLevel: pattern.difficulty,
        publisher: publisherOrganization,
        ...(authorStructuredData() ? { author: authorStructuredData() } : {})
      },
      ...(isPatternIndexable(pattern)
        ? [
            {
              "@type": "FAQPage",
              mainEntity: seo.faqs.map((faq) => ({
                "@type": "Question",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: faq.answer
                },
                name: faq.question
              }))
            }
          ]
        : [])
    ]
  };

  return (
    <article style={{ padding: "44px 0 12px" }}>
      <script
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        type="application/ld+json"
      />
      <div className="container" style={{ display: "grid", gap: 28 }}>
        <nav aria-label="Breadcrumb" className="badge-row">
          <Link href="/patterns" style={{ color: "var(--accent-strong)", fontWeight: 800 }}>
            Patterns
          </Link>
          <span aria-hidden="true" style={{ color: "var(--muted)" }}>
            /
          </span>
          <Link href={seo.topicPath} style={{ color: "var(--accent-strong)", fontWeight: 800 }}>
            {seo.topicLabel}
          </Link>
          <span aria-hidden="true" style={{ color: "var(--muted)" }}>
            /
          </span>
          <span style={{ color: "var(--muted)" }}>{pattern.category}</span>
        </nav>

        <header style={{ display: "grid", gap: 18 }}>
          <PatternBadges pattern={pattern} />
          <h1 className="page-title" style={{ maxWidth: 920 }}>
            {pattern.title}
          </h1>
          <p className="lead" style={{ maxWidth: 860 }}>
            {seo.seoDescription}
          </p>
          <p style={{ color: "var(--muted)", margin: 0 }}>
            {siteAuthor.name ? (
              <>
                By <Link href="/about">{siteAuthor.name}</Link> ·{" "}
              </>
            ) : null}
            Updated <time dateTime={pattern.updatedAt}>{formatDisplayDate(pattern.updatedAt)}</time> · {pattern.difficulty}
          </p>
        </header>

        <div className="content-with-aside" style={{ gap: 28 }}>
          <div className="card" style={{ display: "grid", gap: 28, padding: 24 }}>
            <DetailSection title="What this pattern solves">
              <div style={{ display: "grid", gap: 14 }}>
                {seo.intro.map((paragraph) => (
                  <p key={paragraph} style={{ color: "#415049", lineHeight: 1.65, margin: 0 }}>
                    {paragraph}
                  </p>
                ))}
              </div>
            </DetailSection>

            <DetailSection title="Search intent">
              <p style={{ color: "#415049", lineHeight: 1.65, margin: 0 }}>{seo.searchIntent}</p>
            </DetailSection>

            <DetailSection title="Problem">
              <p style={{ color: "#415049", lineHeight: 1.65, margin: 0 }}>
                {pattern.problemStatement}
              </p>
            </DetailSection>

            <DetailSection title="What the finished pattern should include">
              <BulletList items={seo.finishedOutcome} />
            </DetailSection>

            <DetailSection title="Solution">
<CopyCodeBlock code={pattern.formulaOrCode} />
            </DetailSection>

            <DetailSection title="Implementation checklist">
              <BulletList items={seo.implementationChecklist} />
            </DetailSection>

            <DetailSection title="Step-by-step instructions">
<BulletList items={pattern.stepByStepInstructions} />
            </DetailSection>

            <DetailSection title="When to use">
              <BulletList items={pattern.whenToUse} />
            </DetailSection>

            <DetailSection title="When not to use">
              <BulletList items={pattern.whenNotToUse} />
            </DetailSection>

            <DetailSection title="Common mistakes">
              <BulletList items={pattern.commonMistakes} />
            </DetailSection>

            <DetailSection title="Troubleshooting">
              <BulletList items={pattern.troubleshooting} />
            </DetailSection>

            <DetailSection title="FAQ">
              <div style={{ display: "grid", gap: 16 }}>
                {seo.faqs.map((faq) => (
                  <div key={faq.question}>
                    <h3 style={{ fontSize: "1rem", margin: "0 0 6px" }}>{faq.question}</h3>
                    <p style={{ color: "#415049", lineHeight: 1.65, margin: 0 }}>{faq.answer}</p>
                  </div>
                ))}
              </div>
            </DetailSection>
          </div>

          <aside style={{ display: "grid", gap: 18, alignSelf: "start" }}>
            <div className="card" style={{ padding: 20 }}>
              <h2 style={{ fontSize: "1.15rem", marginTop: 0 }}>Pattern notes</h2>
              <dl style={{ color: "var(--muted)", display: "grid", gap: 12, margin: 0 }}>
                <div>
                  <dt style={{ color: "var(--foreground)", fontWeight: 800 }}>Subcategory</dt>
                  <dd style={{ margin: 0 }}>{pattern.subCategory}</dd>
                </div>
                <div>
                  <dt style={{ color: "var(--foreground)", fontWeight: 800 }}>Estimated time saved</dt>
                  <dd style={{ margin: 0 }}>{pattern.estimatedTimeSaved}</dd>
                </div>
                <div>
                  <dt style={{ color: "var(--foreground)", fontWeight: 800 }}>Topic hub</dt>
                  <dd style={{ margin: 0 }}>
                    <Link href={seo.topicPath}>{seo.topicLabel}</Link>
                  </dd>
                </div>
              </dl>
            </div>
            <div className="card" style={{ padding: 20 }}>
              <h2 style={{ fontSize: "1.15rem", marginTop: 0 }}>Keywords</h2>
              <div className="badge-row">
                {seo.secondaryKeywords.slice(0, 8).map((keyword) => (
                  <span className="badge" key={keyword}>
                    {keyword}
                  </span>
                ))}
              </div>
            </div>
            {pattern.relatedLinks && pattern.relatedLinks.length > 0 ? (
              <div className="card" style={{ padding: 20 }}>
                <h2 style={{ fontSize: "1.15rem", marginTop: 0 }}>Tools and references</h2>
                <div style={{ display: "grid", gap: 10 }}>
                  {pattern.relatedLinks.map((link) => (
                    <Link href={link.href} key={link.href}>
                      {link.label}
                    </Link>
                  ))}
                </div>
              </div>
            ) : null}
            {explainedIn.length > 0 ? (
              <div className="card" style={{ padding: 20 }}>
                <h2 style={{ fontSize: "1.15rem", marginTop: 0 }}>Explained in</h2>
                <div style={{ display: "grid", gap: 10 }}>
                  {explainedIn.map((link) => (
                    <Link href={link.href} key={link.href}>
                      {link.label} <span style={{ color: "var(--muted)", fontSize: "0.85rem" }}>({link.kind})</span>
                    </Link>
                  ))}
                </div>
              </div>
            ) : null}
            {relatedCollections.length > 0 ? (
              <div className="card" style={{ padding: 20 }}>
                <h2 style={{ fontSize: "1.15rem", marginTop: 0 }}>Related collections</h2>
                <div style={{ display: "grid", gap: 10 }}>
                  {relatedCollections.map((collection) => (
                    <Link href={`/collections/${collection.slug}`} key={collection.slug}>
                      {collection.title}
                    </Link>
                  ))}
                </div>
              </div>
            ) : null}
            <DownloadPromo />
            <ServicesCta
              placement="pattern"
              text="If this pattern doesn't fit your app, send a request describing your version."
              title="Pattern not quite working?"
            />
          </aside>
        </div>

        <NewsletterSignup placement="pattern" />

        {relatedPatterns.length > 0 ? (
          <section style={{ display: "grid", gap: 18 }}>
            <h2 className="section-title">Related patterns</h2>
            <div
              className="grid"
              style={{ gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))" }}
            >
              {relatedPatterns.map((relatedPattern) => (
                <PatternCard key={relatedPattern.id} pattern={relatedPattern} />
              ))}
            </div>
          </section>
        ) : null}

        {similarPatterns.length > 0 ? (
          <section style={{ display: "grid", gap: 18 }}>
            <h2 className="section-title">More patterns like this</h2>
            <div
              className="grid"
              style={{ gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))" }}
            >
              {similarPatterns.map((similarPattern) => (
                <PatternCard key={similarPattern.id} pattern={similarPattern} />
              ))}
            </div>
          </section>
        ) : null}
      </div>
    </article>
  );
}
