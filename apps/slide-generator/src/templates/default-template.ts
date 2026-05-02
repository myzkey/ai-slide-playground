export const defaultCustomStyles = `
:root {
  --text-color: #222;
  --muted-color: #5f6368;
  --accent-color: #0d47a1;
}

.reveal {
  font-family: "Noto Sans JP", "Hiragino Kaku Gothic ProN", sans-serif;
  color: var(--text-color);
}

.reveal .slides section {
  text-align: left;
}

.reveal h1,
.reveal h2,
.reveal h3 {
  color: var(--text-color);
  text-transform: none;
}

.reveal .title-slide,
.reveal .section-slide {
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: flex-start;
  height: 100%;
}

.reveal .title-slide h1 {
  font-size: 2.2em;
  margin-bottom: 0.2em;
}

.reveal .subtitle {
  color: var(--muted-color);
  font-size: 0.95em;
}

.reveal .two-column {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 2rem;
  margin-top: 1.2rem;
}

.reveal blockquote {
  width: 100%;
  margin: 1.5rem 0;
  padding: 1rem 1.25rem;
  border-left: 6px solid var(--accent-color);
  background: #f7f9fc;
  box-shadow: none;
}

.reveal .quote-author {
  margin-top: 0.75rem;
  color: var(--muted-color);
  font-size: 0.8em;
  text-align: right;
}

@page {
  size: 1600px 900px;
  margin: 0;
}
`;
