import path from "node:path";
import { pathToFileURL } from "node:url";

import puppeteer from "puppeteer";

export async function generatePdfFromHtml(htmlFilePath: string, outputPdfPath: string): Promise<string> {
  const browser = await puppeteer.launch({
    headless: true,
    args: ["--no-sandbox", "--disable-setuid-sandbox", "--allow-file-access-from-files"]
  });

  try {
    const page = await browser.newPage();
    const htmlUrl = pathToFileURL(path.resolve(htmlFilePath)).href;
    const targetUrl = `${htmlUrl}?print-pdf`;

    await page.goto(targetUrl, { waitUntil: "load", timeout: 30_000 });
    await page.waitForFunction(() => (window as any).__REVEAL_READY__ === true, {
      timeout: 30_000
    });

    await page.emulateMediaType("print");

    await page.pdf({
      path: outputPdfPath,
      printBackground: true,
      landscape: true,
      preferCSSPageSize: true,
      margin: {
        top: "0mm",
        right: "0mm",
        bottom: "0mm",
        left: "0mm"
      }
    });

    return outputPdfPath;
  } finally {
    await browser.close();
  }
}
