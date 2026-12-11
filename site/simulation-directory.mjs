const highlights = {
  "grsim-03-04": [
    "Change the drain resistance and compare the transfer and gain curves.",
    "调整漏极电阻，对比传输曲线和增益曲线。",
  ],
  "grsim-07-01": [
    "Change the collector–base capacitance and observe the gain, bandwidth, and phase.",
    "调整集电极与基极间的电容，观察增益、带宽和相位。",
  ],
  G045: [
    "Vary the discharge current and watch the MOS source and drain voltages change.",
    "调整放电电流，观察 MOS 管源极和漏极电压随时间的变化。",
  ],
  R713: [
    "Compare the step response and delay of distributed and lumped RC models.",
    "比较分布式与集总 RC 模型的阶跃响应和延迟。",
  ],
};

const books = { gray: "Gray", razavi: "Razavi", allen: "Allen" };
const escape = (value) => String(value).replace(/[&<>"']/g, (c) => ({
  "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
})[c]);
const bilingual = (en, zh) => 'data-en="' + escape(en) + '" data-zh="' + escape(zh) + '">' + escape(en);

export function renderSimulationDirectory(catalog) {
  const ids = [...new Set([...Object.keys(highlights), ...Object.keys(catalog)])].filter((id) => Object.hasOwn(catalog, id));
  const cards = ids.map((id) => {
    const { book, ex, title, zh, analysis, schematic, parameters } = catalog[id];
    const summary = highlights[id] ?? (parameters.length
      ? ["Adjust " + parameters.map((p) => p.label).join(", ") + ".", "可调参数：" + parameters.map((p) => p.zh || p.id).join("、") + "。"]
      : ["Run the default testbench and inspect the results.", "运行默认测试电路，查看仿真结果。"]);
    const image = "/sim/data/" + encodeURIComponent(id) + "/" + encodeURIComponent(schematic);
    const run = "/sim/?" + new URLSearchParams({ q: id, lang: "en" });
    const problem = "/browse?" + new URLSearchParams({ scope: book, id, lang: "en" });
    return `<article class="sim-lab-card">
        <header>
          <p>${escape(books[book])} ${escape(ex)}</p>
          <span class="sim-analysis">${escape(analysis)}</span>
        </header>
        <h2 ${bilingual(title, zh)}</h2>
        <div class="sim-card-diagram"><img src="${escape(image)}" alt="" loading="lazy" decoding="async"></div>
        <p class="sim-card-summary" ${bilingual(...summary)}</p>
        <div class="sim-actions">
          <a class="btn sim-card-run" href="${escape(run)}" ${bilingual("Run experiment", "运行实验")}</a>
          <a class="btn" href="${escape(problem)}" ${bilingual("View problem", "查看题目")}</a>
        </div>
      </article>`;
  });
  return `<section id="directory" class="sim-directory" aria-labelledby="directory-title">
      <header class="sim-directory-intro">
        <h1 id="directory-title" ${bilingual("Simulation Lab", "仿真实验馆")}</h1>
      </header>
      ${cards.length ? '<div class="sim-card-grid">' + cards.join("\n") + '</div>'
    : '<p ' + bilingual("No reviewed experiments are available yet.", "暂时没有通过审核的实验。") + '</p>'}
    </section>`;
}
