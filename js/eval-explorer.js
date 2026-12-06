// Interactive Spec & Guardrail Eval Explorer (zero innerHTML, CSP-safe external script)
(function () {
  const roots = document.querySelectorAll("[data-eval-explorer]");
  for (const root of roots) {
    const scriptId = root.dataset.evalSource || "eval-scenarios";
    const dataEl = document.getElementById(scriptId);
    if (!dataEl) continue;
    let scenarios = [];
    try {
      scenarios = JSON.parse(dataEl.textContent || "[]");
    } catch {
      continue;
    }
    if (!scenarios.length) continue;

    const tabs = document.createElement("div");
    tabs.className = "eval-tabs";
    tabs.setAttribute("role", "group");
    tabs.setAttribute("aria-label", "Guardrail and evaluation scenarios");

    const panel = document.createElement("div");
    panel.className = "eval-panel";
    panel.setAttribute("aria-live", "polite");

    root.append(tabs, panel);

    function renderScenario(index) {
      const s = scenarios[index] || scenarios[0];
      const buttons = tabs.querySelectorAll("button");
      buttons.forEach((btn, i) => btn.setAttribute("aria-pressed", String(i === index)));

      panel.replaceChildren();

      const meta = document.createElement("div");
      meta.className = "eval-meta";
      const badge = document.createElement("span");
      badge.className = `eval-badge ${s.tone || "ok"}`;
      badge.textContent = s.gateLabel || "Verified guardrail";
      const title = document.createElement("strong");
      title.textContent = s.title;
      meta.append(badge, title);

      const grid = document.createElement("div");
      grid.className = "eval-grid";

      const fields = [
        ["Input / Trigger", s.input],
        ["Deterministic boundary", s.boundary],
        ["Returned output / hold", s.output],
        ["Automated verification", s.proof],
      ];
      for (const [label, value] of fields) {
        const box = document.createElement("div");
        box.className = "eval-box";
        const b = document.createElement("b");
        b.textContent = label;
        const p = document.createElement("div");
        p.textContent = value;
        box.append(b, p);
        grid.append(box);
      }

      panel.append(meta, grid);
    }

    scenarios.forEach((s, i) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "eval-tab";
      btn.textContent = s.tabLabel || s.title;
      btn.setAttribute("aria-pressed", String(i === 0));
      btn.addEventListener("click", () => renderScenario(i));
      tabs.append(btn);
    });

    renderScenario(0);
  }
})();
