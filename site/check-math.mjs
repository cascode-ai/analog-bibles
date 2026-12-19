import katex from "katex";
import "./public/formulas.js";

export function createMathCheck() {
  const checked = new Set();
  const errors = [];
  let files = 0, formulas = 0;
  return {
    check(file, text) {
      files++;
      for (const { tex, display } of readerMath.extract(text).maths) {
        formulas++;
        const key = (display ? "display:" : "inline:") + tex;
        if (checked.has(key)) continue;
        try {
          // Throw on the same parse errors the reader displays as .katex-error.
          readerMath.render(katex, tex, display, true);
          checked.add(key);
        } catch (error) {
          errors.push(`${file}: ${tex.slice(0, 120)} — ${error.message}`);
        }
      }
    },
    finish() {
      if (errors.length) throw new Error(`${errors.length} KaTeX errors:\n${errors.join("\n")}`);
      return `KaTeX ${katex.version}: ${formulas} formulas in ${files} Markdown files (${checked.size} distinct)`;
    },
  };
}
