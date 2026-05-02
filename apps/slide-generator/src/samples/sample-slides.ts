import type { SlideDeck } from "../types/slide.js";

export const sampleSlideDeck: SlideDeck = {
  title: "スライド生成PoC",
  description: "reveal.js + Puppeteer で HTML/PDF を生成するテスト実装",
  theme: "white",
  slides: [
    {
      layout: "title",
      title: "スライド生成PoC",
      subtitle: "reveal.js + Puppeteer"
    },
    {
      layout: "content",
      title: "背景",
      body: "レポート資料の作成を効率化するため、HTMLベースで自動生成し PDF 化する仕組みを検証する。"
    },
    {
      layout: "bullets",
      title: "現状の課題",
      bullets: [
        "資料作成に時間がかかる",
        "フォーマットが担当者ごとに揺れる",
        "データを資料化する導線がない"
      ]
    },
    {
      layout: "two-column",
      title: "提案する仕組み",
      body: "左: 入力",
      rightBody: "右: 生成\nMarkdown / 簡易HTML / 将来はAPI入力からスライドを生成"
    },
    {
      layout: "content",
      title: "技術構成",
      body: "TypeScript + reveal.js でHTML生成、PuppeteerでPDF出力。pnpmモノレポ配下で運用。"
    },
    {
      layout: "bullets",
      title: "活用例",
      bullets: [
        "定例報告資料",
        "PoC結果の共有",
        "オンボーディング資料"
      ]
    },
    {
      layout: "section",
      title: "今後の拡張",
      subtitle: "Markdown入力 / API化 / AI生成 / PPTX出力"
    },
    {
      layout: "quote",
      title: "次のアクション",
      body: "まずはPoCを運用し、品質・速度・拡張性を評価する。",
      quoteAuthor: "Slide Generator Team"
    }
  ]
};
