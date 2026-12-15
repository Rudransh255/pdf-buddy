import { Marked } from "marked";

const inlineMath = /^(?:\\\([^\n]+?\\\)|\\\[[\s\S]+?\\\]|\$\$[\s\S]+?\$\$)/;
const displayMath = /^ {0,3}(\\\[[\s\S]+?\\\]|\$\$[\s\S]+?\$\$)[ \t]*(?:\r?\n|$)/;
const escapeHtml = (text) => text
  .replaceAll("&", "&amp;")
  .replaceAll("<", "&lt;")
  .replaceAll(">", "&gt;");

// Preserve TeX as text so Markdown can't consume its escapes or format its contents.
export const mathMarkdown = new Marked({
  gfm: true,
  breaks: true,
  extensions: [{
    name: "inlineMath",
    level: "inline",
    start: (src) => {
      const index = src.search(/\\(?:\(|\[)|\$\$/);
      return index < 0 ? undefined : index;
    },
    tokenizer(src) {
      const match = inlineMath.exec(src);
      if (match) return { type: "inlineMath", raw: match[0] };
    },
    renderer: ({ raw }) => `<span>${escapeHtml(raw)}</span>`,
  }, {
    name: "displayMath",
    level: "block",
    tokenizer(src) {
      const match = displayMath.exec(src);
      if (match) return { type: "displayMath", raw: match[0], math: match[1] };
    },
    renderer: ({ math }) => `<div>${escapeHtml(math)}</div>\n`,
  }],
});
