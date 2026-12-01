// Broken internal link check. Run after `npm run build`.
// Starts the built site, opens every page in the sitemap, collects every internal link on each page,
// and fails if any linked path returns 404 or another error.

import { spawn } from "node:child_process";

const port = Number(process.env.LINK_CHECK_PORT ?? 3999);
const base = `http://127.0.0.1:${port}`;
const concurrency = 8;

const server = spawn(process.execPath, ["node_modules/next/dist/bin/next", "start", "-p", String(port)], {
  stdio: ["ignore", "ignore", "inherit"]
});

function stop(code) {
  server.kill();
  process.exit(code);
}

async function waitForServer() {
  for (let attempt = 0; attempt < 60; attempt += 1) {
    try {
      const response = await fetch(base + "/");
      if (response.ok) return;
    } catch {
      // Not listening yet.
    }
    await new Promise((resolve) => setTimeout(resolve, 1000));
  }
  console.error("Link check: the site did not start within 60 seconds. Run npm run build first.");
  stop(1);
}

const normalise = (href) => {
  const path = href.split("#")[0].split("?")[0];
  if (path.length > 1 && path.endsWith("/")) return path.slice(0, -1);
  return path || "/";
};

const decode = (value) => value.replaceAll("&amp;", "&");

async function runPool(items, worker) {
  const queue = [...items];
  await Promise.all(
    Array.from({ length: concurrency }, async () => {
      while (queue.length > 0) await worker(queue.shift());
    })
  );
}

await waitForServer();

const sitemap = await (await fetch(base + "/sitemap.xml")).text();
const pages = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => normalise(new URL(match[1]).pathname));
if (pages.length === 0) {
  console.error("Link check: the sitemap has no pages.");
  stop(1);
}

/** Linked path -> pages that link to it. */
const links = new Map();
const pageErrors = [];

await runPool(pages, async (page) => {
  const response = await fetch(base + page);
  if (!response.ok) {
    pageErrors.push(`${page} (in the sitemap) returned ${response.status}`);
    return;
  }
  const html = await response.text();
  for (const match of html.matchAll(/<a\b[^>]*\bhref="(\/[^"]*)"/g)) {
    const href = decode(match[1]);
    if (href.startsWith("//") || href.startsWith("/_next/") || href.startsWith("/api/")) continue;
    const target = normalise(href);
    const from = links.get(target) ?? new Set();
    from.add(page);
    links.set(target, from);
  }
});

const pageSet = new Set(pages);
const broken = [];
await runPool([...links.keys()].filter((target) => !pageSet.has(target)), async (target) => {
  const response = await fetch(base + target, { redirect: "follow" });
  if (response.status >= 400) broken.push({ target, status: response.status, from: [...links.get(target)] });
});

if (pageErrors.length > 0 || broken.length > 0) {
  console.error(`Link check failed. ${pageErrors.length} sitemap page(s) failed and ${broken.length} linked path(s) are broken:`);
  for (const error of pageErrors) console.error(`- ${error}`);
  for (const { target, status, from } of broken.sort((a, b) => a.target.localeCompare(b.target))) {
    console.error(`- ${target} returned ${status}. Linked from ${from.slice(0, 5).join(", ")}${from.length > 5 ? ` and ${from.length - 5} more` : ""}`);
  }
  stop(1);
}

console.log(`Link check passed: ${pages.length} pages and ${links.size} linked paths, no broken internal links.`);
stop(0);
