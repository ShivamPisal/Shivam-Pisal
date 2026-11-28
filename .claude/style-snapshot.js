// Dev helper: captures computed styles of every element so a styling refactor can be
// checked for visual regressions. Paste into the browser console (or run via a tool):
//   await styleSnapshot("before")   ...refactor + reload...   await styleSnapshot("after")
//   styleDiff("before", "after")
(() => {
  const props = [
    "color", "background-color", "background-image", "border-top-color", "border-bottom-color",
    "border-left-color", "border-right-color", "box-shadow", "filter", "outline-color",
    "font-size", "font-weight", "letter-spacing", "line-height", "border-radius", "text-shadow",
  ];
  // Normalise colour syntax so rgba(...) and color(srgb ...) / color-mix results compare equal.
  const norm = (v) =>
    v
      .replace(/color\(srgb ([\d.e-]+) ([\d.e-]+) ([\d.e-]+)(?: \/ ([\d.e-]+))?\)/g, (_, r, g, b, a) =>
        `rgba(${Math.round(r * 255)}, ${Math.round(g * 255)}, ${Math.round(b * 255)}, ${a === undefined ? 1 : +(+a).toFixed(3)})`)
      .replace(/rgb\((\d+), (\d+), (\d+)\)/g, "rgba($1, $2, $3, 1)")
      .replace(/rgba\((\d+), (\d+), (\d+), ([\d.]+)\)/g, (_, r, g, b, a) => `rgba(${r}, ${g}, ${b}, ${+(+a).toFixed(3)})`);
  const path = (el) => {
    const parts = [];
    for (let e = el; e && e !== document.body; e = e.parentElement) {
      parts.unshift(e.tagName.toLowerCase() + (e.id ? "#" + e.id : ""));
    }
    return parts.slice(-4).join(">");
  };
  window.styleSnapshot = async (name) => {
    await new Promise((r) => setTimeout(r, 1500));
    const rows = [...document.body.querySelectorAll("*")].map((el) => {
      const cs = getComputedStyle(el);
      return [path(el), props.map((p) => norm(cs.getPropertyValue(p))).join(" | ")];
    });
    localStorage.setItem("snap-" + name, JSON.stringify(rows));
    return rows.length;
  };
  // Colours within ±2 per channel and alpha within 0.01 count as equal (rounding noise).
  const close = (a, b) => {
    const na = a.match(/[\d.]+/g) ?? [], nb = b.match(/[\d.]+/g) ?? [];
    if (a.replace(/[\d.]+/g, "#") !== b.replace(/[\d.]+/g, "#") || na.length !== nb.length) return false;
    return na.every((x, i) => Math.abs(x - nb[i]) <= (x.includes(".") || nb[i].includes(".") ? 0.011 : 2));
  };
  window.styleDiff = (a, b) => {
    const A = JSON.parse(localStorage.getItem("snap-" + a));
    const B = JSON.parse(localStorage.getItem("snap-" + b));
    if (A.length !== B.length) return { error: `element count ${A.length} vs ${B.length}` };
    const diffs = [];
    A.forEach(([p, s], i) => {
      const t = B[i][1];
      if (s === t) return;
      const sa = s.split(" | "), ta = t.split(" | ");
      sa.forEach((v, j) => {
        if (v !== ta[j] && !close(v, ta[j])) diffs.push(`${p} ${props[j]}: ${v}  →  ${ta[j]}`);
      });
    });
    return { elements: A.length, changed: diffs.length, diffs: [...new Set(diffs)].slice(0, 60) };
  };
  return "ready";
})();
