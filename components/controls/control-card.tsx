import Link from "next/link";
import { controlPath, type ControlPage } from "@/lib/controls";

export function ControlCard({ page }: { page: ControlPage }) {
  return (
    <Link className="card" href={controlPath(page)} style={{ alignContent: "start", display: "grid", gap: 10, padding: 20 }}>
      <h3 style={{ fontSize: "1.1rem", lineHeight: 1.3, margin: 0, overflowWrap: "anywhere" }}>{page.name}</h3>
      <p style={{ color: "#415049", lineHeight: 1.6, margin: 0 }}>{page.description}</p>
    </Link>
  );
}
