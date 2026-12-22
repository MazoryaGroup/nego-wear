import { geometry, sideOf, bounds } from "./prints.js";
import { s } from "./state.js";
export const colors = ["#212225", "#f6f4ee", "#cabda6", "#6e2134"];
const svg = (v, content) =>
  "data:image/svg+xml;charset=utf-8," +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${v}">${content}</svg>`,
  );
const repeat = (n, fn) => Array.from({ length: n }, (_, i) => fn(i)).join("");
export function artwork(id, light = true) {
  const a = light ? "#fff5da" : "#211f20",
    b = "#ff5832",
    c = "#9b98ff",
    d = "#b9df62";
  const sun = `<circle cx="50" cy="42" r="32" fill="${b}"/>`;
  const ring = (r, k, w = 2) =>
    `<circle cx="50" cy="50" r="${r}" fill="none" stroke="${k}" stroke-width="${w}"/>`;
  const text = (word, y, size, k) =>
    `<text x="50" y="${y}" text-anchor="middle" fill="${k}" font-family="Arial,sans-serif" font-weight="900" font-size="${size}">${word}</text>`;
  const rotate = (n, z) =>
    repeat(n, (i) => `<g transform="rotate(${(i * 360) / n} 50 50)">${z}</g>`);
  return svg(
    "0 0 100 100",
    [
      sun +
        `<path fill="${a}" d="M1 73 32 30 44 43 59 20 99 73H75L59 37 65 61 46 49 34 63 31 44 18 73Z"/>` +
        text("WILD TERRAIN", 87, 10, a),
      rotate(10, `<ellipse cx="50" cy="29" rx="8" ry="21" fill="${a}"/>`) +
        `<circle cx="50" cy="50" r="13" fill="${b}"/>`,
      repeat(3, (i) => text("NEGO", 33 + i * 27, 31, [a, b, a][i])),
      text("OFF", 43, 40, a) + text("GRID", 77, 35, b),
      rotate(
        18,
        `<ellipse cx="50" cy="34" rx="17" ry="32" fill="none" stroke="${c}" stroke-width="1.7"/>`,
      ) + ring(10, a, 3),
      rotate(14, `<path fill="${b}" d="M49 50 44 3 55 15Z"/>`) + ring(19, a),
      ring(42, a) +
        ring(33, c) +
        `<circle cx="50" cy="50" r="18" fill="${a}"/><ellipse cx="50" cy="50" rx="49" ry="10" transform="rotate(-30 50 50)" stroke="${b}" stroke-width="4" fill="none"/>`,
      rotate(
        4,
        `<path fill="${d}" d="M50 50 34 34Q48 32 50 2Q52 32 66 34Z"/>`,
      ) + ring(27, a),
      ring(43, a, 4) +
        ring(31, a, 2) +
        `<circle cx="50" cy="50" r="17" fill="${b}"/><circle cx="50" cy="50" r="4" fill="${a}"/>`,
      repeat(
        19,
        (i) =>
          `<rect x="${4 + i * 5}" y="${41 - Math.abs(26 * Math.sin(i * 0.65))}" width="3" height="${18 + Math.abs(52 * Math.sin(i * 0.65))}" fill="${i % 2 ? a : d}"/>`,
      ) + text("STEREO", 96, 10, a),
      text("VARSITY", 25, 17, a) +
        text("87", 79, 69, b) +
        text("ATHLETIC CLUB", 92, 9, a),
      `<path fill="${d}" d="M51 4H86L58 42H79L20 97 41 54H18Z"/>` +
        text("FAST", 34, 11, a),
      repeat(
        6,
        (i) =>
          `<path fill="none" stroke="${i % 2 ? a : c}" stroke-width="4" d="M3 ${32 + i * 9}q23 -31 47 0t47 0"/>`,
      ),
      ring(40, b, 9) +
        repeat(
          4,
          (i) =>
            `<path d="M${18 + 16 * i} 76l20 -52" stroke="${a}" stroke-width="6"/>`,
        ),
      sun +
        repeat(
          7,
          (i) =>
            `<path d="M${5 + 13 * i} 76v-${17 + ((i * 29) % 40)}" stroke="${a}" stroke-width="10"/>`,
        ) +
        text("CITY LIGHTS", 91, 10, a),
      text("35°41′", 43, 27, a) +
        text("51°25′", 68, 27, c) +
        text("TEHRAN", 85, 10, a),
      `<path fill="${b}" d="M8 6 36 23H64L92 6 82 66 50 93 18 66Z"/><path fill="${a}" d="M11 45 45 58 50 86 55 58 89 45 78 68 50 93 22 68Z"/><path d="M24 42 41 49M76 42 59 49" stroke="#181617" stroke-width="4"/>`,
      `<path fill="${c}" d="M50 42Q-7 -26 9 37L24 54Q1 94 35 82L50 61 65 82Q99 94 76 54L91 37Q107 -26 50 42Z"/><path stroke="${a}" stroke-width="4" d="M50 30v45"/>`,
      ring(42, d, 6) +
        `<path d="M30 56Q50 85 70 56M37 30v13M63 30v13" stroke="${d}" fill="none" stroke-width="6" stroke-linecap="round"/>`,
      `<path fill="${b}" d="M50 90 12 51C-16 17 26 -6 50 24 74 -6 116 17 88 51Z"/>` +
        text("LOVE", 54, 19, "white"),
    ][id],
  );
}
function garment({ model, color, side }) {
  const tee = model === 0,
    k = colors[color];
  const outline = tee
    ? "M192 46 118 72Q103 78 89 99L22 198 102 244 126 210 119 464Q250 477 381 464L374 210 398 244 478 198 411 99Q397 78 382 72L308 46Z"
    : "M192 46 119 74Q92 82 80 130L18 389 34 400 26 434 86 452 97 416 106 409 130 282 121 427 130 437 130 468Q250 480 370 468L370 437 379 427 370 282 394 409 403 416 414 452 474 434 466 400 482 389 420 130Q408 82 381 74L308 46Z";
  const seam = tee
    ? "M29 189 108 235M392 235 471 189M120 454Q250 465 380 454"
    : "M130 437Q250 449 370 437M34 400 97 416M403 416 466 400";
  return svg(
    "0 0 500 500",
    `<defs>
 <linearGradient id="fabric"><stop stop-color="#000" stop-opacity=".2"/><stop offset=".13" stop-color="#fff" stop-opacity=".06"/><stop offset=".218" stop-opacity=".29"/><stop offset=".27" stop-color="#fff" stop-opacity=".09"/><stop offset=".38" stop-opacity=".03"/><stop offset=".62" stop-color="#fff" stop-opacity=".025"/><stop offset=".73" stop-opacity=".06"/><stop offset=".79" stop-opacity=".28"/><stop offset=".91" stop-color="#fff" stop-opacity=".03"/><stop offset="1" stop-opacity=".19"/></linearGradient>
 <path id="body" d="${outline}"/></defs>
 <use href="#body" fill="${k}"/><use href="#body" fill="url(#fabric)"/>
 <path d="${seam}" fill="none" stroke="#000" stroke-opacity=".23" stroke-width="2"/>
 <path d="M119 75Q133 149 126 210L138 241Q142 130 119 75M381 75Q367 149 374 210L362 241Q358 130 381 75M125 424 156 363 126 407M375 399 350 347 374 413" opacity=".11"/>
 ${
   model === 1
     ? `<path fill="${k}" stroke="#0003" d="M155 63Q137 2 250 7Q363 2 345 63L250 ${side ? 151 : 117}Z"/>${side ? "" : '<path d="M175 58Q250 1 325 58L250 110Z" fill="#0007"/><path d="M200 97v73M300 97v64" stroke="#aaa" stroke-width="3"/><path d="M155 406V377L182 340H318L345 377V406Z" stroke="#8886" fill="#0001"/>'}`
     : `<path d="M192 46Q250 51 308 46Q250 ${side ? 103 : 166} 192 46" fill="#0006" stroke="${k}" stroke-width="14"/><path d="M187 46Q250 ${side ? 120 : 186} 313 46" fill="none" stroke="#8887" stroke-width="2"/>`
 }`,
  );
}
export function position(d) {
  const limit = (100 - d.scale) / 2;
  return `width:${d.scale}%;height:${d.scale}%;left:${50 + (d.x * limit) / 100}%;top:${50 + (d.y * limit) / 100}%`;
}
export function picture(d, editing = false) {
  if (d.prints) {
    const side = editing ? d.side : sideOf(d.prints[d.active]);
    const active = d.prints[d.active];
    const [x, y, w, h] = bounds(d, active);
    const guides =
      editing && side === sideOf(active)
        ? `<div class="mp-guide" style="left:${x / 5}%;top:${y / 5}%;width:${w / 5}%;height:${h / 5}%"></div>`
        : "";
    return `<div class="mock" dir="ltr"><img draggable="false" alt="" src="${garment({ ...d, side })}">${guides}${d.prints
      .map((p, i) => {
        if (sideOf(p) !== side) return "";
        const src =
          p.art < 0
            ? s.images.get(-p.art)
            : artwork(p.art, [0, 3].includes(d.color));
        return src
          ? `<span class="mp-layer ${editing && i === d.active ? "mp-active" : ""}" data-layer="${i}" style="${geometry(d, p).style}"><img draggable="false" src="${src}" alt=""></span>`
          : "";
      })
      .join("")}</div>`;
  }

  const src =
    d.art < 0 ? s.images.get(-d.art) : artwork(d.art, [0, 3].includes(d.color));
  return `<div class="mock" dir="ltr"><img draggable="false" alt="" src="${garment(d)}"><div class="print-zone" style="top:${d.model === 1 ? 34 : 27}%">${src ? `<img draggable="false" src="${src}" alt="" style="${position(d)}">` : "—"}</div></div>`;
}
