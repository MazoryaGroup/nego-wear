import ProductDetails, {
  sizeOptions,
  available,
  defaultSize,
} from "./productDetails.js";
import "../css/pages/shop.css";
import { s, persist, escape } from "../studio/state.js";
import { eventTime, isDropPreview } from "../components/Header.js";
import { access } from "./Password.js";

// Sample prices in toman. Supply the same fields when the API is ready.
const samples = [
  ["هودی درنا", "Crane Hoodie", 1, 1140000, "مشکی", "Black"],
  ["تی‌شرت ببر و شقایق", "Tiger & Poppy Tee", 0, 640000, "شیری", "Ivory"],
  ["دورس ستاره", "North Star Crew", 2, 970000, "زرشکی", "Burgundy"],
  ["تی‌شرت تازی", "Greyhound Tee", 0, 640000, "ذغالی", "Charcoal"],
  ["تی‌شرت کوهستان", "Alpine Tee", 0, 640000, "زیتونی", "Olive"],
  ["هودی خار", "Thorn Hoodie", 1, 1140000, "خاکستری", "Grey"],
  ["دورس پروانه", "Morpho Crew", 2, 970000, "مشکی", "Black"],
  ["تی‌شرت ماهی کوی", "Koi Tee", 0, 640000, "سفید", "White"],
].map(([fa, en, model, price, color, shade], i) => ({
  fa,
  en,
  model,
  price,
  color,
  shade,
  id: "item-" + i,
  image: "/assets/nego/item-" + i + ".webp",
  reviews: [18, 15, 12, 17, 28, 40, 33, 24][i],
  date: 8 - i,
}));

const models = ["tee", "hoodie", "crew"];

const norm = (s) =>
  String(s)
    .normalize("NFKC")
    .toLowerCase()
    .replaceAll("ي", "ی")
    .replaceAll("ك", "ک")
    .replace(/[\s\u200c-]+/g, "");
const arrow =
  '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" aria-hidden="true"><path d="M3 12h17m-7-7 7 7-7 7"/></svg>';
const lang = () => (document.documentElement.lang === "fa" ? "fa" : "en");
const word = (fa, en) => (lang() === "fa" ? fa : en);
const price = (n) =>
  Number(n).toLocaleString(lang()) + " " + word("تومان", "Toman");
function link(drop, params) {
  const query = new URLSearchParams();
  if (drop && isDropPreview()) query.set("preview", "1");
  for (const k of ["category", "q", "sort", "page"])
    if (params[k] && !(k === "page" && params[k] === 1))
      query.set(k, params[k]);
  return (drop ? "#/drop" : "#/shop") + (query.size ? "?" + query : "");
}
export default function Shop(t, items = samples) {
  return collection(t, items);
}
export function collection(t, items, number) {
  const drop = !!number;
  const query = new URLSearchParams(location.hash.split("?")[1]);
  const detailUrl = (id) => {
    const params = new URLSearchParams(query);
    params.delete("size");
    params.delete("qty");
    if (id) params.set("product", id);
    else params.delete("product");
    return (drop ? "#/drop" : "#/shop") + (params.size ? "?" + params : "");
  };
  if (query.has("product")) {
    return ProductDetails(t, items, query.get("product"), number, detailUrl);
  }
  const category = models.includes(query.get("category"))
    ? query.get("category")
    : "";
  const q = query.get("q")?.trim() || "";
  const sorts = {
    latest: [word("جدیدترین", "Latest"), (a, b) => b.date - a.date],
    review: [word("محبوب‌ترین", "Popular"), (a, b) => b.reviews - a.reviews],
    asc: [
      word("ارزان‌ترین", "Price: low to high"),
      (a, b) => a.price - b.price,
    ],
    desc: [
      word("گران‌ترین", "Price: high to low"),
      (a, b) => b.price - a.price,
    ],
    date: [word("قدیمی‌ترین", "Oldest"), (a, b) => a.date - b.date],
  };
  const sort = Object.hasOwn(sorts, query.get("sort"))
    ? query.get("sort")
    : "latest";
  const rows = items
    .filter(
      (p) =>
        (!category || models[p.model] === category) &&
        [
          p.fa,
          p.en,
          p.color,
          p.shade,
          p.id,
          ["t-shirt", "hoodie", "sweatshirt"][p.model],
          ["تیشرت", "هودی", "دورس"][p.model],
        ].some((v) => norm(v).includes(norm(q))),
    )
    .sort(sorts[sort][1]);
  const pages = Math.ceil(rows.length / 8),
    page = Math.max(1, Math.min(pages, parseInt(query.get("page"), 10) || 1));
  const url = (patch) =>
    link(drop, { category, q, sort, ...patch }).replaceAll("&", "&amp;");
  const labels = [
    word("همه", "All"),
    t("nw_model0"),
    t("nw_model1"),
    t("nw_model2"),
  ];
  return `<div class="page Shop ${drop ? "Drop" : ""}"><div class="page-wrapper"><div class="main-wrapper">
 <slot data-part="Header"></slot>
 <nego-store class="ns" ${drop ? "data-limited" : ""}>
 ${
   drop
     ? `<div class="ns-cover"><div><small>${word("کالکشن محدود · فقط ۲۴ ساعت", "Limited collection · 24 hours")}</small><h1 dir="ltr">DROP ${escape(number)}</h1><a href="#/shop">${word("فروشگاه اصلی", "Main shop")}${arrow}</a></div></div>`
     : `<div class="ns-heading"><h1>${word("فروشگاه", "Shop")}</h1><a href="#/dashboard/garments">${word("طراحی لباس من", "Design your own")}${arrow}</a></div>
 <div class="ns-custom">${models.map((_, i) => `<a href="#/dashboard/studio?model=${i}"><img src="/assets/nego/category-${i}.webp" alt=""><span><small>${word("چاپ اختصاصی", "Custom print")}</small>${labels[i + 1]}</span>${arrow}</a>`).join("")}</div>`
 }
 <div class="ns-body">
 <div class="ns-tools"><nav aria-label="${t("categories_47")}">${["", ...models].map((id, i) => `<a href="${url({ category: id })}" ${category === id ? 'class="chosen" aria-current="true"' : ""}>${labels[i]}</a>`).join("")}</nav>
 <label><select aria-label="${word("مرتب‌سازی", "Sort products")}">${Object.entries(
   sorts,
 )
   .map(
     ([id, [label]]) =>
       `<option value="${id}" ${sort === id ? "selected" : ""}>${label}</option>`,
   )
   .join("")}</select></label></div>
 ${q ? `<div class="ns-query">${t("search_43")} · <bdi>${escape(q)}</bdi> <a aria-label="${t("remove_65")}" href="${url({ q: "" })}">×</a></div>` : ""}
 <div class="ns-grid">${rows
   .slice((page - 1) * 8, page * 8)
   .map(
     (p) =>
       `<article class="pd-card"><a class="ns-item" href="${escape(detailUrl(p.id))}"><span class="ns-frame"><img src="${escape(p.image)}" alt=""></span><span>${escape(p[lang()])}</span><bdi>${price(p.price)}</bdi></a><button type="button" class="ns-quick" aria-label="${word("انتخاب سریع", "Quick view")} ${escape(p[lang()])}" aria-haspopup="dialog" data-item="${escape(JSON.stringify(p))}">+</button></article>`,
   )
   .join("")}</div>
 ${rows.length ? "" : `<p class="ns-empty">${t("no_items_found_69")} <a href="${url({ category: "", q: "" })}">${t("see_all_products_453")}</a></p>`}
 ${pages > 1 ? `<nav class="ns-pages">${page > 1 ? `<a href="${url({ page: page - 1 })}">${t("previous_80")}</a>` : ""}<bdi>${page} / ${pages}</bdi>${page < pages ? `<a href="${url({ page: page + 1 })}">${t("next_91")}</a>` : ""}</nav>` : ""}
 </div>
 <dialog aria-labelledby="ns-name"><div class="ns-modal"><button data-close aria-label="${word("بستن", "Close")}">×</button><img alt=""><div>
 <h2 id="ns-name"></h2><p data-shade></p><bdi data-cost></bdi>
 <div data-options></div>
 <a class="ns-full" data-full>${word("جزئیات و راهنمای سایز", "View details & size guide")} ↗</a>
 <div class="ns-buy"><div dir="ltr"><button data-step="-1" aria-label="−">−</button><output></output><button data-step="1" aria-label="+">+</button></div><button data-add>${t("add_to_cart_443")}</button></div>
 <p role="status"></p><a data-cart hidden href="#/dashboard/cart">${t("your_cart_62")}${arrow}</a>
 </div></div></dialog>
 </nego-store><slot data-part="Footer"></slot></div></div></div>`;
}
class Store extends HTMLElement {
  connectedCallback() {
    const drop = this.hasAttribute("data-limited");
    const get = (s) => this.querySelector(s),
      dialog = get("dialog");
    const check = () => {
      if (drop && !access().allowed) {
        dialog?.close();
        location.reload();
        return false;
      }
      return true;
    };
    if (drop) this.timer = setInterval(check, 1000);
    if (get("select"))
      get("select").onchange = (e) => {
        location.hash = link(drop, {
          ...Object.fromEntries(
            new URLSearchParams(location.hash.split("?")[1]),
          ),
          page: 1,
          sort: e.target.value,
        });
      };
    let item = this.dataset.product ? JSON.parse(this.dataset.product) : null,
      qty = 1;
    const fullLink = () => {
      if (!get("[data-full]")) return;
      const params = new URLSearchParams(location.hash.split("?")[1]);
      params.set("product", item.id);
      if (get("input:checked")) params.set("size", get("input:checked").value);
      params.set("qty", qty);
      get("[data-full]").href = (drop ? "#/drop?" : "#/shop?") + params;
    };
    const sync = () => {
      const size = Number(get("input:checked")?.value);
      const remaining = (index) =>
        Math.max(
          0,
          available(item, index) -
            s.cart
              .filter((i) => i.stock?.id === item.id && i.size === index)
              .reduce((a, i) => a + i.qty, 0),
        );
      this.querySelectorAll('input[name="ns-size"]').forEach((radio) => {
        radio.disabled = !remaining(Number(radio.value));
      });
      const left = remaining(size);
      qty = Math.max(1, Math.min(qty, left));
      get('[data-step="-1"]').disabled = qty <= 1;
      get('[data-step="1"]').disabled = qty >= left;
      this.querySelectorAll("[data-add]").forEach((b) => (b.disabled = !left));
      const note = get("[data-left]");
      if (note)
        note.textContent = left
          ? word(
              left.toLocaleString("fa") + " عدد قابل سفارش",
              left + " available",
            )
          : word("ناموجود یا در سبد خرید", "Sold out or already in bag");
      fullLink();
      if (this.dataset.product && Number.isInteger(size)) {
        const url = new URL(location.href);
        const [path, query] = url.hash.split("?");
        const params = new URLSearchParams(query);
        if (params.get("product") === item.id) {
          params.set("size", size);
          params.set("qty", qty);
          history.replaceState(history.state, "", path + "?" + params);
        }
      }
      get("output").textContent = qty.toLocaleString(lang());
      get("[data-cost]").textContent = price(item.price * qty);
    };
    if (item) {
      qty =
        parseInt(
          new URLSearchParams(location.hash.split("?")[1]).get("qty"),
          10,
        ) || 1;
      sync();
    }
    this.addEventListener("change", (e) => {
      if (e.target.name === "ns-size") {
        qty = 1;
        sync();
        get("[role=status]").textContent = "";
      }
    });
    this.onclick = async (e) => {
      if (!check()) return;
      const el = e.target.closest("button");
      if (e.target === dialog || el?.hasAttribute("data-close"))
        return dialog?.close();
      if (!el) return;
      if (el.dataset.item) {
        item = JSON.parse(el.dataset.item);
        qty = 1;
        get("dialog img").src = item.image;
        get("h2").textContent = item[lang()];
        get("[data-shade]").textContent = word(item.color, item.shade);
        get("[role=status]").textContent = "";
        get("[data-cart]").hidden = true;
        get("[data-options]").innerHTML = sizeOptions(item, defaultSize(item));
        sync();
        dialog.showModal();
      } else if (el.dataset.step) {
        qty = Math.max(1, Math.min(99, qty + Number(el.dataset.step)));
        sync();
      } else if (el.hasAttribute("data-add")) {
        const size = Number(get("input:checked")?.value);
        if (!available(item, size)) return;
        const cart = s.cart.map((i) => ({ ...i }));
        const row = cart.find(
          (i) => i.stock?.id === item.id && i.size === size,
        );
        if ((row?.qty || 0) + qty > available(item, size)) {
          sync();
          return;
        }
        if (row) row.qty = Math.min(99, row.qty + qty);
        else
          cart.push({
            model: item.model,
            stock: item,
            size,
            qty,
            ...(drop
              ? { expiresAt: Date.now() + access().end - eventTime() }
              : {}),
          });
        el.disabled = true;
        try {
          if (!import.meta.env.DEV) throw Error("Preview only");
          await persist({ cart });
          const n = s.cart
            .reduce((sum, i) => sum + i.qty, 0)
            .toLocaleString(lang());
          const bag = this.closest(".Shop")?.querySelector(".nw-bag");
          if (bag) {
            bag.querySelector("bdi").textContent = n;
            bag.setAttribute("aria-label", word("سبد خرید", "Cart") + " " + n);
          }
          get("[role=status]").textContent = word(
            "به سبد خرید اضافه شد.",
            "Added to your bag.",
          );
          get("[data-cart]").hidden = false;
          if (el.hasAttribute("data-buy"))
            location.hash = "/dashboard/checkout";
        } catch {
          get("[role=status]").textContent = word(
            "ذخیره نشد. برای پیش‌نمایش از نسخهٔ محلی استفاده کن.",
            "Could not save. Use the local preview.",
          );
        } finally {
          el.disabled = false;
          sync();
        }
      }
    };
  }
  disconnectedCallback() {
    clearInterval(this.timer);
  }
}
if (!customElements.get("nego-store"))
  customElements.define("nego-store", Store);
