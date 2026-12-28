// Runs after `vite build`.
//
// GitHub Pages can only serve real files. Without this step, /research/* has no file
// behind it, so Pages answers with 404.html (HTTP 404) and search engines never index
// the research pages. This script writes a copy of the built index.html into
// dist/research/<slug>/index.html for every research page, with that page's own
// title, description and canonical URL, so each one is served with HTTP 200.
//
// When you add a research page, add it to App.tsx, to the list below and to
// public/sitemap.xml.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const SITE = "https://jacklinzhouxing.github.io";
const NAME = "Jack Linzhou Xing";

const pages = [
  {
    path: "research/automation",
    title: "Technology, Automation, and Work",
    description:
      "Research by Jack Linzhou Xing on human-machine interactions and labor transformation in digital platforms, autonomous vehicles, and generative AI.",
  },
  {
    path: "research/infrastructure",
    title: "Digital Infrastructure",
    description:
      "Research by Jack Linzhou Xing on the development trajectories of digital infrastructure such as contact tracing, e-government platforms, and cloud infrastructure.",
  },
  {
    path: "research/governance",
    title: "Strategies and Governance of Emerging Tech",
    description:
      "Research by Jack Linzhou Xing on platform governance, innovation policies, and state-tech relations.",
  },
  {
    path: "research/innovation",
    title: "Interdisciplinary Understanding of Innovation",
    description:
      "Research by Jack Linzhou Xing bridging the history of science and technology, STS, and innovation studies.",
  },
];

const dist = join(dirname(fileURLToPath(import.meta.url)), "..", "dist");
const template = readFileSync(join(dist, "index.html"), "utf8");

const escapeAttr = (value) =>
  value.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");

function replaceOnce(html, pattern, replacement, label) {
  if (!pattern.test(html)) {
    throw new Error(`prerender-routes: could not find ${label} in dist/index.html`);
  }
  return html.replace(pattern, replacement);
}

for (const page of pages) {
  const url = `${SITE}/${page.path}/`;
  const title = escapeAttr(`${page.title} | ${NAME}`);
  const description = escapeAttr(page.description);

  let html = template;
  html = replaceOnce(html, /<title>[^<]*<\/title>/, `<title>${title}</title>`, "<title>");
  html = replaceOnce(
    html,
    /<meta name="description" content="[^"]*" \/>/,
    `<meta name="description" content="${description}" />`,
    "meta description",
  );
  html = replaceOnce(
    html,
    /<link rel="canonical" href="[^"]*" \/>/,
    `<link rel="canonical" href="${url}" />`,
    "canonical link",
  );
  html = replaceOnce(
    html,
    /<meta property="og:title" content="[^"]*" \/>/,
    `<meta property="og:title" content="${title}" />`,
    "og:title",
  );
  html = replaceOnce(
    html,
    /<meta property="og:description" content="[^"]*" \/>/,
    `<meta property="og:description" content="${description}" />`,
    "og:description",
  );
  html = replaceOnce(
    html,
    /<meta property="og:url" content="[^"]*" \/>/,
    `<meta property="og:url" content="${url}" />`,
    "og:url",
  );
  html = replaceOnce(
    html,
    /<meta name="twitter:title" content="[^"]*" \/>/,
    `<meta name="twitter:title" content="${title}" />`,
    "twitter:title",
  );
  html = replaceOnce(
    html,
    /<meta name="twitter:description" content="[^"]*" \/>/,
    `<meta name="twitter:description" content="${description}" />`,
    "twitter:description",
  );

  const outDir = join(dist, page.path);
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "index.html"), html);
  console.log(`prerender-routes: wrote ${page.path}/index.html`);
}
