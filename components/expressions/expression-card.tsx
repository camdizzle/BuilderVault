import Link from "next/link";
import { expressionPath, type ExpressionPage } from "@/lib/expressions";

export function ExpressionCard({ page }: { page: ExpressionPage }) {
  return (
    <Link className="card" href={expressionPath(page)} style={{ alignContent: "start", display: "grid", gap: 10, padding: 20 }}>
      <h3 style={{ fontFamily: "ui-monospace, SFMono-Regular, Menlo, Consolas, monospace", fontSize: "1.1rem", lineHeight: 1.3, margin: 0, overflowWrap: "anywhere" }}>{page.name}</h3>
      <p style={{ color: "#415049", lineHeight: 1.6, margin: 0 }}>{page.description}</p>
    </Link>
  );
}
