/* Interactive Workforce Planner wage-target slider (real engine sweep: The Print House, 2026-12-28).
 * Computed deterministically from week-store.cjs (sales £19,646.80 ex VAT, 362 h demand, 0 h below minimum).
 */
(() => {
  const DATA = {
    20: { budget: 392936, cost: 390560, paid: 252, short: 124, pct: 19.88 },
    21: { budget: 412583, cost: 407960, paid: 264, short: 112, pct: 20.76 },
    22: { budget: 432230, cost: 431885, paid: 280.5, short: 96, pct: 21.98 },
    23: { budget: 451876, cost: 446980, paid: 290, short: 87.5, pct: 22.75 },
    24: { budget: 471523, cost: 468000, paid: 304, short: 77, pct: 23.82 },
    25: { budget: 491170, cost: 491080, paid: 320, short: 64.5, pct: 25.0 },
    26: { budget: 510817, cost: 510780, paid: 334, short: 53.5, pct: 26.0 },
    27: { budget: 530464, cost: 526900, paid: 344, short: 46, pct: 26.82 },
    28: { budget: 550110, cost: 545740, paid: 356, short: 37.5, pct: 27.78 },
    29: { budget: 569757, cost: 569460, paid: 372, short: 27.5, pct: 28.98 },
    30: { budget: 589404, cost: 587820, paid: 384, short: 22, pct: 29.92 },
  };
  const DEMAND = 362;
  const BASE = DATA[24];

  const slider = document.getElementById("wageTargetSlider");
  if (!slider) return;

  const outTarget = document.getElementById("simTarget");
  const outCost = document.getElementById("simCost");
  const outCostNote = document.getElementById("simCostNote");
  const outPaid = document.getElementById("simPaid");
  const outPaidNote = document.getElementById("simPaidNote");
  const outShort = document.getElementById("simShort");
  const outShortNote = document.getElementById("simShortNote");
  const outBar = document.getElementById("simCoverFill");
  const outSummary = document.getElementById("simSummary");
  const presets = document.querySelectorAll("[data-sim-preset]");

  const gbp = (pence) =>
    "£" + Math.round(pence / 100).toLocaleString("en-GB");
  const hrs = (h) => (Number.isInteger(h) ? h : h.toFixed(1)) + " h";
  const signedGbp = (diff) =>
    diff === 0
      ? "Baseline (24%)"
      : (diff > 0 ? "+" : "−") + gbp(Math.abs(diff)) + " vs 24%";
  const signedHrs = (diff) =>
    diff === 0
      ? "Baseline (24%)"
      : (diff > 0 ? "+" : "−") + hrs(Math.abs(diff)) + " vs 24%";

  function syncSlider(val) {
    slider.style.setProperty("--attr-min", slider.min || 20);
    slider.style.setProperty("--attr-max", slider.max || 30);
    slider.style.setProperty("--control-value", val);
  }

  function render() {
    const t = Number(slider.value);
    const row = DATA[t] || BASE;
    syncSlider(t);

    const dCost = row.cost - BASE.cost;
    const dPaid = row.paid - BASE.paid;
    const dShort = row.short - BASE.short;
    const coveredPct = Math.max(
      0,
      Math.min(100, Math.round(((DEMAND - row.short) / DEMAND) * 100)),
    );

    if (outTarget) outTarget.textContent = t + "%";
    if (outCost) outCost.textContent = gbp(row.cost);
    if (outCostNote)
      outCostNote.innerHTML =
        row.pct.toFixed(2) + "% of £19,647<br>" + signedGbp(dCost);
    if (outPaid) outPaid.textContent = hrs(row.paid);
    if (outPaidNote)
      outPaidNote.innerHTML = "Paid shift hours<br>" + signedHrs(dPaid);
    if (outShort) outShort.textContent = hrs(row.short);
    if (outShortNote)
      outShortNote.innerHTML =
        coveredPct + "% of 362 h covered<br>" + signedHrs(dShort);
    if (outBar) outBar.style.width = coveredPct + "%";

    slider.setAttribute(
      "aria-valuetext",
      t +
        "% target: " +
        gbp(row.cost) +
        " wages, " +
        hrs(row.paid) +
        " paid, " +
        hrs(row.short) +
        " short of forecast demand",
    );

    if (outSummary) {
      outSummary.textContent =
        t === 24
          ? "At 24%, the rota meets minimum staffing during opening hours, yet still leaves 77 h of busy-period forecast demand uncovered."
          : t > 24
            ? "Lifting the target to " +
              t +
              "% adds " +
              gbp(dCost) +
              " of scheduled wages (+" +
              hrs(dPaid) +
              ") and cuts uncovered demand by " +
              hrs(Math.abs(dShort)) +
              "."
            : "Cutting the target to " +
              t +
              "% trims " +
              gbp(Math.abs(dCost)) +
              " from wages (−" +
              hrs(Math.abs(dPaid)) +
              ") — pushing uncovered demand up by " +
              hrs(dShort) +
              ".";
    }

    presets.forEach((btn) => {
      btn.setAttribute(
        "aria-pressed",
        String(Number(btn.dataset.simPreset) === t),
      );
    });
  }

  slider.addEventListener("input", render);
  presets.forEach((btn) => {
    btn.addEventListener("click", () => {
      slider.value = btn.dataset.simPreset;
      render();
    });
  });

  render();
})();
