import "../css/pages/productDetails.css";
import { escape } from "../studio/state.js";
const sizes = ["S", "M", "L", "XL", "XXL"];
const fa = () => document.documentElement.lang === "fa";
const l = (a, b) => (fa() ? a : b);
const num = (n) => n.toLocaleString(fa() ? "fa" : "en");
const chart = [
  [
    [51, 54, 57, 60, 63],
    [68, 70, 72, 74, 76],
    [21, 22, 23, 24, 25],
  ],
  [
    [55, 58, 61, 64, 67],
    [66, 68, 70, 72, 74],
    [59, 60, 61, 62, 63],
  ],
  [
    [54, 57, 60, 63, 66],
    [65, 67, 69, 71, 73],
    [57, 58, 59, 60, 61],
  ],
];
const images = { "item-0": "crane", "item-1": "tiger", "limited-0": "dragon" };
const tones = {
  Black: "#161616",
  Grey: "#999",
  Ivory: "#eee9dd",
  Olive: "#555742",
  Burgundy: "#60232c",
  Charcoal: "#424141",
  White: "#fff",
  Red: "#ae1722",
};
export const available = (p, i) =>
  Number.isInteger(i) && i >= 0 && i < sizes.length
    ? Number((p.stock ?? [5, 8, 7, 5, 3])[i] ?? 0)
    : 0;
export function defaultSize(p) {
  const raw = new URLSearchParams(location.hash.split("?")[1]).get("size");
  const index = raw === null ? 1 : Number(raw);
  return available(p, index)
    ? index
    : sizes.findIndex((_, i) => available(p, i) > 0);
}
export function sizeOptions(p, selected) {
  return `<fieldset class="np-sizes"><legend>${l("سایز", "Size")}</legend>
 <div dir="ltr">${sizes.map((s, i) => `<label><input type="radio" name="ns-size" value="${i}" ${i === selected ? "checked" : ""} ${available(p, i) ? "" : "disabled"}><span>${s}</span></label>`).join("")}</div></fieldset><small data-left aria-live="polite"></small>`;
}
function guide(p) {
  const columns = [
    l("عرض سینه", "Chest width"),
    l("قد لباس", "Length"),
    l("آستین", "Sleeve"),
  ];
  const values = p.measurements ?? chart[p.model];
  return `<dialog class="np-guide" aria-labelledby="np-guide-heading"><div>
 <button type="button" data-close aria-label="${l("بستن", "Close")}">×</button>
 <h2 id="np-guide-heading">${l("راهنمای سایز", "Size guide")}</h2>
 <p>${l("یک لباس مشابه رو روی سطح صاف پهن کن. عرض سینه رو از زیر یک بغل تا زیر بغل دیگه و قد لباس رو از سرشانه تا لبهٔ پایین بگیر.", "Lay a similar garment flat. Measure across the chest from armpit to armpit and from the shoulder to the bottom hem.")}</p>
 <table><caption>${l("اندازه‌های نمونه به سانتی‌متر", "Sample measurements in cm")}</caption><thead><tr><th>${l("سایز", "Size")}</th>${columns.map((c) => `<th>${c}</th>`).join("")}</tr></thead>
 <tbody>${sizes.map((s, i) => `<tr data-row="${i}"><th scope="row">${s}</th>${values.map((row) => `<td>${num(row[i])}</td>`).join("")}</tr>`).join("")}</tbody></table>
 </div></dialog>`;
}
function gallery(p, title) {
  const photos = [{ src: p.image, pos: "center", scale: 1 }];
  if (images[p.id])
    photos.push({
      src: "/assets/nego/" + images[p.id] + ".webp",
      pos: "82% center",
      scale: 1,
    });
  photos.push({ src: p.image, pos: "center", scale: 2 });
  return `<div class="np-gallery"><button type="button" class="np-main" aria-label="${l("بزرگ‌نمایی", "Zoom")}" aria-pressed="false"><img src="${escape(p.image)}" alt="${title}" fetchpriority="high"><span aria-hidden="true">＋</span></button>
 <div class="np-thumbs">${photos.map(({ src, pos, scale }, i) => `<button aria-label="${l("تصویر", "Photo")} ${num(i + 1)}" aria-pressed="${!i}"><img src="${escape(src)}" alt="" style="object-position:${pos};transform:scale(${scale})"></button>`).join("")}</div></div>`;
}
export default function ProductDetails(t, items, id, drop, url) {
  const p = items.find((row) => String(row.id) === id);
  const back = escape(url()),
    collection = drop ? "DROP " + escape(drop) : l("فروشگاه", "Shop");
  if (!p)
    return `<div class="page Shop"><slot data-part="Header"></slot><p class="ns-empty">${t("no_items_found_69")}<a href="${back}">${collection}</a></p><slot data-part="Footer"></slot></div>`;
  const title = escape(l(p.fa, p.en)),
    color = escape(l(p.color, p.shade));
  const related = items
    .filter((row) => row.id !== p.id)
    .sort((a, b) => Number(b.model === p.model) - Number(a.model === p.model))
    .slice(0, 3);
  const reviews = p.comments ?? [
    [
      "رها",
      "Raha",
      "برای تن‌خور آزاد یک سایز بزرگ‌تر گرفتم.",
      "I went up a size for a looser fit.",
    ],
    [
      "آرین",
      "Arin",
      "جزئیات چاپ روی پارچه خیلی خوب دیده می‌شه.",
      "The fine lines of the print look great on the fabric.",
    ],
  ];
  const fit = [
    l(
      "تی‌شرت نخی با برش آزاد و یقهٔ گرد.",
      "Relaxed cotton tee with a ribbed crew neck.",
    ),
    l(
      "هودی با برش آزاد، سرشانهٔ افتاده و جیب کانگورویی.",
      "Relaxed hoodie with dropped shoulders and a kangaroo pocket.",
    ),
    l(
      "دورس یقه‌گرد با سرآستین و لبهٔ کش‌بافت.",
      "Crewneck sweatshirt with ribbed cuffs and hem.",
    ),
  ][p.model];
  return `<div class="page Shop ProductDetails"><div class="page-wrapper"><div class="main-wrapper"><slot data-part="Header"></slot>
 <nego-store class="ns np" data-product="${escape(JSON.stringify(p))}" ${drop ? "data-limited" : ""}>
 <nav class="np-crumb"><a href="#/">${t("home_45")}</a><span>/</span><a href="${back}"><bdi>${collection}</bdi></a><span>/</span>${title}</nav>
 <nego-product>
 <div class="np-grid">${gallery(p, title)}
 <div class="np-info">
 <small class="np-tag">${drop ? collection + " · " + l("نسخه محدود", "Limited edition") : t("nw_model" + p.model)}</small>
 <h1>${title}</h1>
 <div class="np-line"><bdi data-cost></bdi><button data-ratings><bdi>★★★★★</bdi> <u>${num(reviews.length)} ${l("دیدگاه", "reviews")}</u></button></div>
 <p class="np-color"><i style="background:${tones[p.shade] || "#ccc"}"></i>${t("color_431")} · ${color}</p>
 <div class="np-sizebox"><button data-guide>${l("راهنمای سایز", "Size guide")}</button>${sizeOptions(p, defaultSize(p))}</div>
 <div class="ns-buy"><div dir="ltr"><button data-step="-1" aria-label="−">−</button><output></output><button data-step="1" aria-label="+">+</button></div><button data-add>${t("add_to_cart_443")}</button></div>
 <button class="np-now" data-add data-buy>${t("buy_now_444")}</button>
 <div class="np-message"><span role="status"></span> <a data-cart hidden href="#/dashboard/cart">${t("your_cart_62")}</a></div>
 <details open><summary>${t("description_503")}</summary><p>${escape(fit)} ${l("طرح روی پشت لباس چاپ شده.", "The print is on the back.")}</p></details>
 <details><summary>${l("شست‌وشو و نگهداری", "Care instructions")}</summary><p>${l("پشت‌ورو و با آب سرد بشور. اتو رو مستقیم روی چاپ نذار.", "Wash inside out in cold water. Do not iron over the print.")}</p></details>
 <details><summary>${t("shipping_returns_542")}</summary><p><a href="#/faq">${l("شرایط ارسال و بازگشت", "Shipping and returns FAQ")}</a> · <a href="#/contact-us">${t("contact_12")}</a></p></details>
 <details class="np-reviews"><summary>${t("reviews_505")} (${num(reviews.length)})</summary>${reviews.map(([a, b, c, d]) => `<p><strong>${escape(l(a, b))}</strong> · ★★★★★<br>${escape(l(c, d))}</p>`).join("")}<a href="#/login">${t("write_a_review_551")}</a></details>
 </div></div>${guide(p)}</nego-product>
 <section class="np-related"><h2>${t("related_products_568")}</h2><div>${related.map((r) => `<a href="${escape(url(r.id))}"><img src="${escape(r.image)}" loading="lazy" alt="">${escape(l(r.fa, r.en))}<bdi>${num(r.price)} ${t("nw_toman")}</bdi></a>`).join("")}</div></section>
 </nego-store><slot data-part="Footer"></slot></div></div></div>`;
}
class ProductPanel extends HTMLElement {
  connectedCallback() {
    const get = (q) => this.querySelector(q),
      main = get(".np-main"),
      img = get(".np-main img");
    const zoom = (value) => {
      main.setAttribute("aria-pressed", String(value));
      get(".np-main span").textContent = value ? "−" : "＋";
    };
    this.onclick = (e) => {
      const b = e.target.closest("button");
      if (!b) return;
      if (b === main) zoom(main.getAttribute("aria-pressed") !== "true");
      if (b.closest(".np-thumbs")) {
        zoom(false);
        const choice = b.querySelector("img");
        img.src = choice.src;
        img.style.cssText = choice.style.cssText;
        this.querySelectorAll(".np-thumbs button").forEach((el) =>
          el.setAttribute("aria-pressed", String(el === b)),
        );
      }
      if (b.hasAttribute("data-guide")) {
        this.querySelectorAll("[data-row]").forEach((row) =>
          row.classList.toggle(
            "selected",
            row.dataset.row === get("input:checked")?.value,
          ),
        );
        get("dialog").showModal();
      }
      if (b.hasAttribute("data-ratings")) {
        const reviews = get(".np-reviews");
        reviews.open = true;
        reviews.scrollIntoView({ block: "center" });
        reviews.querySelector("summary").focus({ preventScroll: true });
      }
    };
  }
}
if (!customElements.get("nego-product"))
  customElements.define("nego-product", ProductPanel);
