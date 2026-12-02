import Link from "next/link";
import { notFound } from "next/navigation";
import { LearningPathView, pathLinkStyle as linkStyle } from "@/components/learning/learning-path-view";
import { getLearningPath, moreLearningPaths } from "@/lib/more-learning-paths";

export const dynamicParams = false;

export function generateStaticParams() {
  return moreLearningPaths.map((path) => ({ slug: path.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const path = getLearningPath(slug);

  if (!path) {
    return { title: "Learning path not found" };
  }

  return {
    title: path.title,
    description: path.description,
    keywords: path.keywords,
    alternates: { canonical: path.path },
    openGraph: { title: path.title, description: path.description, type: "website", url: path.path }
  };
}

export default async function MoreLearningPathPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const path = getLearningPath(slug);

  if (!path) {
    notFound();
  }

  const others = [
    { href: "/start", label: "Power Apps" },
    { href: "/start/flows", label: "Power Automate" },
    ...moreLearningPaths.filter((other) => other.slug !== path.slug).map((other) => ({ href: other.path, label: other.name.replace(/^Learn /, "").replace(/ step by step$/, "") }))
  ];

  return (
    <LearningPathView
      afterPath={
        <>
          When you get stuck, paste the message into the <Link href="/errors" style={linkStyle}>error library</Link>, look up a term in the <Link href="/glossary" style={linkStyle}>glossary</Link>, or browse every <Link href="/guides" style={linkStyle}>how-to guide</Link>. Other learning paths:{" "}
          {others.map((other, index) => (
            <span key={other.href}>
              <Link href={other.href} style={linkStyle}>{other.label}</Link>
              {index < others.length - 1 ? ", " : "."}
            </span>
          ))}
        </>
      }
      eyebrow={path.eyebrow}
      faqs={path.faqs}
      heading={path.heading}
      lead={path.lead}
      name={path.name}
      path={path.path}
      placement={`start-${path.slug}`}
      steps={path.steps}
      stepsHeading={path.stepsHeading}
    />
  );
}
