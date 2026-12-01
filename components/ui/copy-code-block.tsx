"use client";

import { useState } from "react";
import { trackEvent } from "@/lib/analytics";
import { copyText } from "@/lib/clipboard";

type CopyCodeBlockProps = {
  code: string;
  label?: string;
  /** Optional analytics event name sent when the code is copied. */
  copyEvent?: string;
};

export function CopyCodeBlock({ code, copyEvent = "Code Copied", label = "Formula / code" }: CopyCodeBlockProps) {
  const [status, setStatus] = useState<"idle" | "copied" | "failed">("idle");
  const copied = status === "copied";

  async function copyCode() {
    if (!(await copyText(code))) {
      setStatus("failed");
      return;
    }
    trackEvent(copyEvent, { label, path: window.location.pathname });
    setStatus("copied");
    window.setTimeout(() => setStatus("idle"), 1800);
  }

  return (
    <div className="code-block">
      <div
        style={{
          alignItems: "center",
          borderBottom: "1px solid rgba(255, 255, 255, 0.12)",
          display: "flex",
          justifyContent: "space-between",
          padding: "10px 12px"
        }}
      >
        <span style={{ color: "#b8d8ce", fontSize: "0.85rem", fontWeight: 700 }}>
          {label}
        </span>
        <button
          aria-label="Copy code"
          onClick={copyCode}
          style={{
            background: copied ? "#d9f99d" : "#f8fafc",
            border: "0",
            borderRadius: 6,
            color: "#14211d",
            cursor: "pointer",
            fontWeight: 800,
            minHeight: 34,
            padding: "0 12px"
          }}
          type="button"
        >
          {copied ? "Copied" : "Copy"}
        </button>
      </div>
      <p aria-live="polite" className="copy-status" role="status">
        {status === "copied" ? "Copied to the clipboard." : status === "failed" ? "Couldn't copy. Select the text below and copy it yourself." : ""}
      </p>
      <pre>
        <code>{code}</code>
      </pre>
    </div>
  );
}
