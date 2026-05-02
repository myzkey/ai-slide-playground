import path from "node:path";
import { createRequire } from "node:module";

import { SlideDeckSchema, type Slide } from "../types/slide.js";
const require = createRequire(import.meta.url);
const PptxGenJS = require("pptxgenjs");

const COLORS = {
  bg: "FFFFFF",
  text: "222222",
  muted: "5F6368",
  accent: "0D47A1"
};

function normalizeLayout(layout: Slide["layout"]): "title" | "section" | "content" | "bullets" {
  if (layout === "title" || layout === "section" || layout === "content" || layout === "bullets") {
    return layout;
  }
  return "content";
}

function addTitle(slide: any, title: string): void {
  slide.addText(title, {
    x: 0.7,
    y: 0.55,
    w: 12.0,
    h: 0.9,
    fontFace: "Meiryo",
    fontSize: 34,
    bold: true,
    color: COLORS.text
  });
}

function addSubtitle(slide: any, subtitle?: string): void {
  if (!subtitle) return;
  slide.addText(subtitle, {
    x: 0.72,
    y: 1.5,
    w: 12.0,
    h: 0.45,
    fontFace: "Meiryo",
    fontSize: 18,
    color: COLORS.muted
  });
}

function addBody(slide: any, body?: string): void {
  if (!body) return;
  slide.addText(body, {
    x: 0.8,
    y: 2.0,
    w: 11.8,
    h: 3.6,
    fontFace: "Meiryo",
    fontSize: 20,
    color: COLORS.text,
    valign: "top"
  });
}

function addBullets(slide: any, bullets?: string[]): void {
  if (!bullets || bullets.length === 0) return;
  const runs = bullets.map((item) => ({
    text: item,
    options: {
      bullet: { indent: 14 },
      breakLine: true
    }
  }));

  slide.addText(runs, {
    x: 0.9,
    y: 2.0,
    w: 11.4,
    h: 4.2,
    fontFace: "Meiryo",
    fontSize: 21,
    color: COLORS.text,
    paraSpaceAfterPt: 14,
    valign: "top"
  });
}

function renderSlide(pptxSlide: any, slide: Slide): void {
  pptxSlide.background = { color: COLORS.bg };

  const layout = normalizeLayout(slide.layout);

  if (layout === "title") {
    addTitle(pptxSlide, slide.title);
    addSubtitle(pptxSlide, slide.subtitle);
    return;
  }

  if (layout === "section") {
    pptxSlide.addShape("line", {
      x: 0.75,
      y: 1.65,
      w: 2.2,
      h: 0,
      line: { color: COLORS.accent, pt: 2 }
    });
    addTitle(pptxSlide, slide.title);
    addSubtitle(pptxSlide, slide.subtitle);
    return;
  }

  addTitle(pptxSlide, slide.title);

  if (layout === "bullets") {
    addBullets(pptxSlide, slide.bullets);
    return;
  }

  addBody(pptxSlide, slide.body ?? slide.rightBody);
}

export async function generatePptx(input: unknown, outputFilePath: string): Promise<string> {
  const deck = SlideDeckSchema.parse(input);

  const pptx = new PptxGenJS();
  pptx.layout = "LAYOUT_WIDE";
  pptx.author = "slide-generator";
  pptx.subject = deck.description ?? "Slide deck";
  pptx.title = deck.title;
  pptx.company = "ai-slide";
  pptx.lang = "ja-JP";

  for (const slide of deck.slides) {
    const pptxSlide = pptx.addSlide();
    renderSlide(pptxSlide, slide);
  }

  await pptx.writeFile({ fileName: path.resolve(outputFilePath) });
  return outputFilePath;
}
