// Shared by the classic reader script and the Node build check.
globalThis.readerMath = {
  extract(text) {
    const maths = [];
    const keep = (tex, display) => {
      maths.push({ tex, display });
      return "@@MATH" + (maths.length - 1) + "@@";
    };
    const src = text
      .replace(/\$\$([\s\S]+?)\$\$/g, (_, m) => keep(m, true))
      .replace(/\\\[([\s\S]+?)\\\]/g, (_, m) => keep(m, true))
      .replace(/\\\(([\s\S]+?)\\\)/g, (_, m) => keep(m, false))
      .replace(/\$(?!\s)((?:\\\$|[^$\n])+?)\$/g, (_, m) => keep(m, false));
    return { src, maths };
  },

  render(katex, tex, displayMode, throwOnError = false) {
    return katex.renderToString(tex, { displayMode, throwOnError, trust: false, maxExpand: 1000 });
  },
};
