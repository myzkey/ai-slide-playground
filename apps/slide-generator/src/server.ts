import { serve } from "@hono/node-server";
import { Hono } from "hono";

import { generateRevealHtml } from "./generators/reveal-generator.js";
import { sampleSlideDeck } from "./samples/sample-slides.js";

const app = new Hono();

app.get("/", (c) => {
  const html = generateRevealHtml(sampleSlideDeck);
  return c.html(html);
});

app.get("/health", (c) => c.json({ ok: true }));

const port = Number(process.env.PORT ?? 3000);

serve({
  fetch: app.fetch,
  port
});

console.log(`[slide-generator] dev server started: http://localhost:${port}`);
