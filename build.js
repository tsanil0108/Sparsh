import { createHash } from "node:crypto";
import { build } from "esbuild";
import fs from "node:fs";
import React from "react";
import { renderToString } from "react-dom/server";
import { pages, branches } from "./src/data/catalog.js";
const origin =
  process.env.SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? "https://" + process.env.VERCEL_PROJECT_PRODUCTION_URL
    : "");
const base = origin ? new URL(origin).origin : "";
fs.rmSync("dist", { recursive: true, force: true });
fs.cpSync("public", "dist", { recursive: true });
const styles = ["site", "editorial", "studio"]
  .map((name) => fs.readFileSync("src/styles/" + name + ".css", "utf8"))
  .join("\n");
const cssFile =
  "site-" +
  createHash("sha256").update(styles).digest("hex").slice(0, 12) +
  ".css";
fs.writeFileSync("dist/" + cssFile, styles);
await build({
  entryPoints: ["src/main.jsx"],
  bundle: true,
  minify: true,
  outfile: "dist/app.js",
});
await build({
  entryPoints: ["src/App.jsx"],
  bundle: true,
  platform: "node",
  packages: "external",
  format: "esm",
  outfile: ".server.mjs",
});
const { default: App } = await import("./.server.mjs");
const urls = [];
for (const [route, label] of Object.entries(pages)) {
  const branch = branches.find((b) => b.id === route);
  const title = branch
    ? "Men’s Massage in " + label + " | " + branch.name
    : route
      ? label + " | Sparsh Men’s Wellness"
      : "Men’s Massage in Mumbai, Navi Mumbai & Dombivli | Sparsh";
  const desc = branch
    ? "Contact " +
      branch.name +
      " in " +
      label +
      ", " +
      branch.city +
      " on +91 " +
      branch.phone +
      " for men’s massage, directions and appointment requests."
    : {
        "": "Explore four Sparsh massage centres across Mumbai, Navi Mumbai and Dombivli. Compare treatments and request a visit.",
        about:
          "Learn about Sparsh and explore our illustrative centre gallery.",
        branches:
          "Explore Andheri West, Byculla East, Vashi and Dombivli West area maps and phone numbers.",
        clients: "Plan your first visit or send private feedback to Sparsh.",
        contact: "Call, message or email a Sparsh centre about your visit.",
        faq: "Answers about massage appointments, facilities and rescheduling.",
        privacy: "How Sparsh handles booking and contact information.",
        treatments:
          "Compare oil, cream, steam and cupping prices at Dombivli West.",
      }[route];
  const url = base + "/" + (route ? route + "/" : "");
  urls.push(url);
  const schema = {
    "@context": "https://schema.org",
    "@type": branch ? "LocalBusiness" : "WebPage",
    name: branch?.name || title,
    description: desc,
    url: base ? url : undefined,
    ...(branch
      ? { telephone: "+91" + branch.phone, areaServed: branch.area }
      : {}),
  };
  const html = `<!doctype html><html lang="en-IN"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${title}</title><meta name="description" content="${desc}"><link rel="icon" href="/logo.svg"><link rel="stylesheet" href="/${cssFile}"><meta property="og:title" content="${title}"><meta property="og:description" content="${desc}"><meta property="og:type" content="website"><meta name="twitter:card" content="summary_large_image">${base ? '<link rel="canonical" href="' + url + '"><meta property="og:url" content="' + url + '"><meta property="og:image" content="' + base + (branch?.image || "/images/hero.webp") + '">' : ""}<script type="application/ld+json">${JSON.stringify(schema)}</script></head><body><div id="root" data-route="${route}">${renderToString(React.createElement(App, { route }))}</div><script defer src="/app.js"></script></body></html>`;
  fs.mkdirSync("dist/" + route, { recursive: true });
  fs.writeFileSync("dist/" + route + "/index.html", html);
}
if (base)
  fs.writeFileSync(
    "dist/sitemap.xml",
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' +
      urls.map((url) => "<url><loc>" + url + "</loc></url>").join("") +
      "</urlset>",
  );
fs.writeFileSync(
  "dist/robots.txt",
  "User-agent: *\nAllow: /\n" +
    (base ? "Sitemap: " + base + "/sitemap.xml" : ""),
);
