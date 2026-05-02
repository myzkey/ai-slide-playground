import path from "node:path";
import { fileURLToPath } from "node:url";

import { generatePdfFromHtml } from "./generators/pdf-generator.js";
import { generatePptx } from "./generators/pptx-generator.js";
import { writeRevealHtml } from "./generators/reveal-generator.js";
import { sampleSlideDeck } from "./samples/sample-slides.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const projectRoot = path.resolve(__dirname, "..");
const outputDir = path.join(projectRoot, "output");
const htmlPath = path.join(outputDir, "slides.html");
const pdfPath = path.join(outputDir, "slides.pdf");
const pptxPath = path.join(outputDir, "slides.pptx");

async function generateHtml(): Promise<void> {
  console.log("[slide-generator] HTML generation started");
  const generatedPath = await writeRevealHtml(sampleSlideDeck, htmlPath);
  console.log("[slide-generator] HTML generation completed");
  console.log(`[slide-generator] output: ${generatedPath}`);
}

async function generatePdf(): Promise<void> {
  console.log("[slide-generator] PDF generation started");
  const generatedPath = await generatePdfFromHtml(htmlPath, pdfPath);
  console.log("[slide-generator] PDF generation completed");
  console.log(`[slide-generator] output: ${generatedPath}`);
}

async function generatePptxFile(): Promise<void> {
  console.log("[slide-generator] PPTX generation started");
  const generatedPath = await generatePptx(sampleSlideDeck, pptxPath);
  console.log("[slide-generator] PPTX generation completed");
  console.log(`[slide-generator] output: ${generatedPath}`);
}

async function run(): Promise<void> {
  const command = process.argv[2] ?? "generate";

  if (command === "generate:html") {
    await generateHtml();
    return;
  }

  if (command === "generate:pdf") {
    await generatePdf();
    return;
  }

  if (command === "generate:pptx") {
    await generatePptxFile();
    return;
  }

  if (command === "generate") {
    await generateHtml();
    await generatePdf();
    await generatePptxFile();
    return;
  }

  throw new Error(`Unknown command: ${command}`);
}

run().catch((error) => {
  console.error("[slide-generator] error", error);
  process.exit(1);
});
