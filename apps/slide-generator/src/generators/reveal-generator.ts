import { mkdir, writeFile } from "node:fs/promises";
import { readFileSync } from "node:fs";
import { createRequire } from "node:module";
import path from "node:path";

import { defaultCustomStyles } from "../templates/default-template.js";
import { SlideDeckSchema, type Slide } from "../types/slide.js";

const require = createRequire(import.meta.url);

function escapeHtml(input: string): string {
  return input
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function getRevealAssets(theme: string): { revealCss: string; themeCss: string; revealJs: string } {
  const revealPkgPath = require.resolve("reveal.js/package.json");
  const revealRoot = path.dirname(revealPkgPath);
  const revealCss = readFileSync(path.join(revealRoot, "dist", "reveal.css"), "utf8");
  const revealJs = readFileSync(path.join(revealRoot, "dist", "reveal.js"), "utf8");

  const requestedThemePath = path.join(revealRoot, "dist", "theme", `${theme}.css`);
  const fallbackThemePath = path.join(revealRoot, "dist", "theme", "white.css");
  let themeCss = "";

  try {
    themeCss = readFileSync(requestedThemePath, "utf8");
  } catch {
    themeCss = readFileSync(fallbackThemePath, "utf8");
  }

  return { revealCss, themeCss, revealJs };
}

function renderSlide(slide: Slide): string {
  const subtitle = slide.subtitle ? `<p class=\"subtitle\">${escapeHtml(slide.subtitle)}</p>` : "";
  const notes = slide.notes ? `<aside class=\"notes\">${escapeHtml(slide.notes)}</aside>` : "";

  switch (slide.layout) {
    case "title":
      return `<section><div class=\"title-slide\"><h1>${escapeHtml(slide.title)}</h1>${subtitle}</div>${notes}</section>`;
    case "section":
      return `<section><div class=\"section-slide\"><h2>${escapeHtml(slide.title)}</h2>${subtitle}</div>${notes}</section>`;
    case "content":
      return `<section><h2>${escapeHtml(slide.title)}</h2><p>${escapeHtml(slide.body ?? "")}</p>${notes}</section>`;
    case "bullets":
      return `<section><h2>${escapeHtml(slide.title)}</h2><ul>${(slide.bullets ?? [])
        .map((item) => `<li>${escapeHtml(item)}</li>`)
        .join("")}</ul>${notes}</section>`;
    case "two-column":
      return `<section><h2>${escapeHtml(slide.title)}</h2><div class=\"two-column\"><div><p>${escapeHtml(
        slide.body ?? ""
      )}</p></div><div><p>${escapeHtml(slide.rightBody ?? "")}</p></div></div>${notes}</section>`;
    case "quote":
      return `<section><h2>${escapeHtml(slide.title)}</h2><blockquote>${escapeHtml(
        slide.body ?? ""
      )}</blockquote><p class=\"quote-author\">${escapeHtml(slide.quoteAuthor ?? "")}</p>${notes}</section>`;
    default:
      return `<section><h2>${escapeHtml(slide.title)}</h2>${notes}</section>`;
  }
}

export function generateRevealHtml(input: unknown): string {
  const deck = SlideDeckSchema.parse(input);
  const slidesHtml = deck.slides.map((slide) => renderSlide(slide)).join("\n");
  const { revealCss, themeCss, revealJs } = getRevealAssets(deck.theme);

  return `<!doctype html>
<html lang="ja">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${escapeHtml(deck.title)}</title>
  <style>${revealCss}</style>
  <style>${themeCss}</style>
  <style>${defaultCustomStyles}</style>
</head>
<body>
  <div class="reveal">
    <div class="slides">
${slidesHtml}
    </div>
  </div>

  <script>${revealJs}</script>
  <script>
    const deck = new Reveal({
      width: 1600,
      height: 900,
      margin: 0.03,
      hash: true,
      controls: true,
      progress: true,
      center: false,
      pdfSeparateFragments: false
    });
    window.__REVEAL_READY__ = false;
    deck.initialize().then(() => {
      window.__REVEAL_READY__ = true;
    });
  </script>
</body>
</html>`;
}

export async function writeRevealHtml(input: unknown, outputFilePath: string): Promise<string> {
  const html = generateRevealHtml(input);
  await mkdir(path.dirname(outputFilePath), { recursive: true });
  await writeFile(outputFilePath, html, "utf8");
  return outputFilePath;
}
