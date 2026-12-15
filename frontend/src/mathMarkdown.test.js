import assert from "node:assert/strict";
import { mathMarkdown } from "./mathMarkdown.js";

const answer = String.raw`1. **Partial derivatives** satisfy \(u_x=v_y\).
2. The limit is \(\frac{f(z+\Delta z)-f(z)}{\Delta z}\).`;
const html = mathMarkdown.parse(answer);
assert.match(html, /<ol>/);
assert.match(html, /<strong>Partial derivatives<\/strong>/);
assert.ok(html.includes(String.raw`<span>\(u_x=v_y\)</span>`));
assert.ok(html.includes(String.raw`<span>\(\frac{f(z+\Delta z)-f(z)}{\Delta z}\)</span>`));
assert.ok(mathMarkdown.parse(String.raw`\[ a < b \]`).includes(String.raw`<div>\[ a &lt; b \]</div>`));
assert.ok(mathMarkdown.parse("$$\na_b = 1\n$$").includes("<div>$$\na_b = 1\n$$</div>"));
assert.ok(mathMarkdown.parse("Code: `\\(x_i\\)`").includes(String.raw`<code>\(x_i\)</code>`));
