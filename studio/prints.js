// Demo catalog. Dimensions in cm, prices in toman, positions in a 500 × 500 view.
export const fees = [490000, 990000, 820000];
export const formats = [
  [5, 5],
  [10, 10],
  [20, 20],
  [30, 40],
];
const base = [80000, 150000, 250000, 400000];
const rates = {
  0: base,
  1: [90000, 165000, 270000, 420000],
  2: [85000, 160000, 260000, 410000],
  private: [95000, 170000, 280000, 440000],
};
export const price = (p) =>
  (rates[p.art < 0 ? "private" : p.art] ?? base)[p.format];
export const tr = (fa, en) =>
  document.documentElement.lang === "fa" ? fa : en;
export const zones = () =>
  tr(
    ["جلو", "پشت", "آستین راست", "آستین چپ"],
    ["Front", "Back", "Right sleeve", "Left sleeve"],
  );
export const cm = (p) =>
  formats[p.format].join("×") + " " + tr("سانتی‌متر", "cm");
export const sideOf = (p) => (p.zone === 1 ? 1 : 0);
export const layers = (d) =>
  d.prints ?? [
    { art: d.art ?? 0, zone: d.side || 0, format: 1, x: d.x || 0, y: d.y || 0 },
  ];
export const unit = (d) =>
  d.stock?.price ??
  fees[d.model] + layers(d).reduce((sum, p) => sum + price(p), 0);
export const description = (d, t) =>
  layers(d)
    .map(
      (p) =>
        zones()[p.zone] +
        " · " +
        (p.art < 0 ? t("nw_private") : t("nw_cat" + Math.floor(p.art / 2))) +
        " #" +
        (p.art < 0 ? -p.art : p.art + 1) +
        " · <bdi>" +
        cm(p) +
        "</bdi>",
    )
    .join("<br>");
export function select(d, index) {
  d.active = index;
  const p = d.prints[index];
  d.side = sideOf(p);
  d.art = p.art;
}
export function prepare(d) {
  if (!d.prints) {
    d.prints = layers(d);
    select(d, 0);
  }
  return d.prints[d.active];
}
export function bounds(d, p) {
  if (p.zone >= 2) {
    const right = p.zone === 2;
    const x = 94;
    return [
      right ? x : 500 - x,
      d.model === 0 ? 166 : 236,
      d.model === 0 ? 50 : 50,
      d.model === 0 ? 54 : 124,
    ];
  }
  const top = d.model === 1 ? 163 : p.zone === 1 ? 95 : 115;
  const end = d.model === 1 && !p.zone ? 335 : 419;
  return [250, (top + end) / 2, 218, end - top];
}
export function geometry(d, p) {
  const [cx, cy, w, h] = bounds(d, p);
  const [width, height] = formats[p.format].map((n) => n * 4);
  const dx = (w - width) / 2,
    dy = (h - height) / 2;
  const x = cx + (dx * p.x) / 100,
    y = cy + (dy * p.y) / 100;
  return {
    dx,
    dy,
    style: `width:${width / 5}%;height:${height / 5}%;left:${x / 5}%;top:${y / 5}%`,
  };
}
export function addLayer(d) {
  const current = prepare(d);
  const zone = d.side;
  const p = {
    zone,
    format: 1,
    art: current.art < 0 ? 0 : (current.art + 1) % 20,
    x: 0,
    y: 0,
  };
  const occupied = d.prints.filter((i) => i.zone === zone);
  for (const [x, y] of [
    [0, 0],
    [75, -70],
    [-75, -70],
    [75, 70],
    [-75, 70],
    [0, -75],
    [0, 75],
    [-75, 0],
    [75, 0],
  ]) {
    Object.assign(p, { x, y });
    if (
      occupied.every((i) => {
        const a = geometry(d, i),
          b = geometry(d, p);
        return (
          Math.abs(a.dx * i.x - b.dx * x) / 100 >=
            (formats[i.format][0] + 10) * 2 ||
          Math.abs(a.dy * i.y - b.dy * y) / 100 >=
            (formats[i.format][1] + 10) * 2
        );
      })
    )
      break;
  }
  d.prints.push(p);
  select(d, d.prints.length - 1);
}
