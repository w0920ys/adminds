// ego-browser nodejs < check.js 로 실행한다. 맨 위 FILES에 검사할 도식 HTML의 절대 경로를 적는다.
// 이미지 높이, 글자 크기와 굵기, 대비, 특수기호를 한 번에 확인해 출력한다.
const FILES = [
  // "/절대/경로/도식.html",
];
const task = await createTaskSpace("adminds diagram check");
const page = task.page("p1");
await page.cdp("Emulation.setDeviceMetricsOverride", { width: 720, height: 800, deviceScaleFactor: 2, mobile: false });
for (const f of FILES) {
  await page.goto("file://" + f);
  const r = await page.evaluate(() => {
    const cv = document.createElement("canvas"); cv.width = cv.height = 1;
    const cx = cv.getContext("2d", { willReadFrequently: true });
    const rgb = c => { cx.clearRect(0, 0, 1, 1); cx.fillStyle = "#000"; cx.fillStyle = c; cx.fillRect(0, 0, 1, 1); const d = cx.getImageData(0, 0, 1, 1).data; return [d[0], d[1], d[2], d[3] / 255]; };
    const lum = ([r, g, b]) => { const t = v => { v /= 255; return v <= 0.04045 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); }; return 0.2126 * t(r) + 0.7152 * t(g) + 0.0722 * t(b); };
    const cr = (a, b) => { const A = lum(a), B = lum(b); return (Math.max(A, B) + 0.05) / (Math.min(A, B) + 0.05); };
    const bgOf = e => { for (let x = e; x; x = x.parentElement) { const v = rgb(getComputedStyle(x).backgroundColor); if (v[3] > 0.99) return v; } return [255, 255, 255, 1]; };
    const fig = document.querySelector(".fig");
    const problems = []; const sizes = new Set(); const weights = new Set();
    for (const e of fig.querySelectorAll("*")) {
      if (![...e.childNodes].some(c => c.nodeType === 3 && c.textContent.trim())) continue;
      const cs = getComputedStyle(e); sizes.add(cs.fontSize); weights.add(cs.fontWeight);
      const ratio = cr(rgb(cs.color), bgOf(e)); const isKey = !!e.closest(".key, .bad, .hero");
      const need = isKey ? 7 : 4.5;
      if (ratio < need) problems.push(`대비 부족 ${ratio.toFixed(2)} < ${need}: ${e.textContent.trim().slice(0, 20)}`);
      if (/[·…→←↑↓※①-⑳★☆✓✔•◆■□]/.test(e.textContent)) problems.push(`특수기호: ${e.textContent.trim().slice(0, 20)}`);
    }
    for (const w of weights) if (!["400", "600"].includes(w)) problems.push(`굵기 ${w}는 기준(400, 600) 밖`);
    for (const s of sizes) if (!["14px", "16px"].includes(s)) problems.push(`크기 ${s}는 기준(14, 16) 밖`);
    const rows = {};
    for (const c of fig.querySelectorAll(".step, .col")) { const t = Math.round(c.getBoundingClientRect().top); (rows[t] ||= new Set()).add(Math.round(c.getBoundingClientRect().height)); }
    for (const [t, hs] of Object.entries(rows)) if (hs.size > 1) problems.push(`같은 줄 상자 높이가 다름: ${[...hs].join(", ")}`);
    return { height: Math.ceil(fig.getBoundingClientRect().height), sizes: [...sizes], weights: [...weights], problems };
  });
  console.log(f.split("/").pop(), JSON.stringify(r));
}
await page.cdp("Emulation.clearDeviceMetricsOverride");
await task.finish({ keep: [] });
