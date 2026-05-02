# ai-slide

reveal.js / Puppeteer / PptxGenJS を使って、同じ `SlideDeck` データから HTML / PDF / PPTX を生成する PoC です。

## Setup

```bash
pnpm install
```

Puppeteer のブラウザが未導入の場合は以下を実行してください。

```bash
pnpm --filter slide-generator exec puppeteer browsers install chrome
```

## Commands

```bash
# 開発サーバー起動 (http://localhost:3000)
pnpm --filter slide-generator dev

# TypeScript build
pnpm --filter slide-generator build

# HTMLのみ生成
pnpm --filter slide-generator generate:html

# PDFのみ生成 (既存HTMLを利用)
pnpm --filter slide-generator generate:pdf

# PPTXのみ生成
pnpm --filter slide-generator generate:pptx

# HTML / PDF / PPTX をまとめて生成
pnpm --filter slide-generator generate
```

## Output

生成物は以下に出力されます。

- `apps/slide-generator/output/slides.html`
- `apps/slide-generator/output/slides.pdf`
- `apps/slide-generator/output/slides.pptx`

## Project Structure

```text
apps/slide-generator
├─ src
│  ├─ generators
│  │  ├─ reveal-generator.ts
│  │  ├─ pdf-generator.ts
│  │  └─ pptx-generator.ts
│  ├─ samples
│  │  └─ sample-slides.ts
│  ├─ templates
│  │  └─ default-template.ts
│  ├─ types
│  │  └─ slide.ts
│  ├─ main.ts
│  └─ server.ts
└─ output
```

## Notes

- `SlideDeck` は `src/types/slide.ts` で定義しています。
- `layout` は HTML 側で複数対応、PPTX 側は `title / section / content / bullets` をサポートし、未対応は `content` 扱いです。
